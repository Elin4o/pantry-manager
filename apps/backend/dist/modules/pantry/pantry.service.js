"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PantryService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const pantry_item_entity_1 = require("./entities/pantry-item.entity");
const item_status_enum_1 = require("./enums/item-status.enum");
let PantryService = class PantryService {
    items;
    constructor(items) {
        this.items = items;
    }
    async findAll(scope, query) {
        const { category, location, search, expiringInDays } = query;
        const status = query.status ?? item_status_enum_1.ItemStatus.ACTIVE;
        const page = query.page ?? 1;
        const limit = query.limit ?? 20;
        const qb = this.items
            .createQueryBuilder('item')
            .where('item.status = :status', { status });
        if ('householdId' in scope) {
            qb.andWhere('item.householdId = :householdId', scope);
        }
        else {
            qb.andWhere('item.householdId IN (SELECT m."householdId" FROM household_members m WHERE m."userId" = :userId)', scope);
        }
        if (category)
            qb.andWhere('item.category = :category', { category });
        if (location)
            qb.andWhere('item.location = :location', { location });
        if (search) {
            qb.andWhere('item.name ILIKE :search', {
                search: `%${search.replace(/[\\%_]/g, '\\$&')}%`,
            });
        }
        if (expiringInDays !== undefined) {
            qb.andWhere('item.expirationDate <= CURRENT_DATE + CAST(:days AS int)', {
                days: expiringInDays,
            });
        }
        if (status === item_status_enum_1.ItemStatus.ACTIVE) {
            qb.orderBy('item.expirationDate', 'ASC', 'NULLS LAST');
        }
        else {
            qb.orderBy('item.statusChangedAt', 'DESC', 'NULLS LAST');
        }
        const [data, total] = await qb
            .addOrderBy('item.id', 'ASC')
            .skip((page - 1) * limit)
            .take(limit)
            .getManyAndCount();
        return { data, total, page, limit };
    }
    async findOne(householdId, id) {
        const item = await this.items.findOneBy({ id, householdId });
        if (!item)
            throw new common_1.NotFoundException();
        return item;
    }
    create(householdId, userId, dto) {
        const item = this.items.create({
            ...dto,
            householdId,
            createdById: userId,
        });
        this.checkPackage(item);
        return this.items.save(item);
    }
    async update(householdId, id, dto) {
        const item = await this.findOne(householdId, id);
        Object.assign(item, Object.fromEntries(Object.entries(dto).filter(([, v]) => v !== undefined)));
        this.checkPackage(item);
        return this.items.save(item);
    }
    async changeStatus(householdId, id, status) {
        const item = await this.findOne(householdId, id);
        if (item.status === status)
            return item;
        item.status = status;
        item.statusChangedAt = new Date();
        return this.items.save(item);
    }
    async remove(householdId, id) {
        const item = await this.findOne(householdId, id);
        await this.items.remove(item);
    }
    checkPackage(item) {
        if ((item.packageSize == null) !== (item.packageUnit == null)) {
            throw new common_1.BadRequestException('packageSize и packageUnit should be passed together');
        }
    }
};
exports.PantryService = PantryService;
exports.PantryService = PantryService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(pantry_item_entity_1.PantryItem)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], PantryService);
//# sourceMappingURL=pantry.service.js.map