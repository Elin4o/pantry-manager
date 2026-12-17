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
Object.defineProperty(exports, "__esModule", { value: true });
exports.HouseholdsService = void 0;
const typeorm_1 = require("typeorm");
const common_1 = require("@nestjs/common");
const household_member_entity_1 = require("./entities/household-member.entity");
const household_entity_1 = require("./entities/household.entity");
const household_role_enum_1 = require("./enums/household-role.enum");
let HouseholdsService = class HouseholdsService {
    dataSource;
    constructor(dataSource) {
        this.dataSource = dataSource;
    }
    async findMine(userId) {
        const memberships = await this.dataSource.manager.find(household_member_entity_1.HouseholdMember, {
            where: { userId },
            relations: { household: true },
            order: { createdAt: 'ASC' },
        });
        return memberships.map(({ household, role }) => ({
            id: household.id,
            name: household.name,
            role,
        }));
    }
    findOne(id) {
        return this.dataSource.manager.findOneByOrFail(household_entity_1.Household, { id });
    }
    create(userId, dto) {
        return this.dataSource.transaction(async (manager) => {
            const household = await manager.save(manager.create(household_entity_1.Household, { name: dto.name }));
            await manager.save(manager.create(household_member_entity_1.HouseholdMember, {
                userId,
                householdId: household.id,
                role: household_role_enum_1.HouseholdRole.OWNER,
            }));
            return household;
        });
    }
    async rename(id, name) {
        const household = await this.dataSource.manager.findOneByOrFail(household_entity_1.Household, {
            id,
        });
        household.name = name;
        return this.dataSource.manager.save(household);
    }
    async delete(id, name) {
        const household = await this.dataSource.manager.findOneByOrFail(household_entity_1.Household, {
            id,
            name,
        });
        await this.dataSource.manager.remove(household);
    }
    async listMembers(householdId) {
        const rows = await this.dataSource.manager.find(household_member_entity_1.HouseholdMember, {
            where: { householdId },
            relations: { user: true },
            order: { createdAt: 'ASC' },
        });
        return rows.map((member) => ({
            id: member.id,
            userId: member.userId,
            displayName: member.user.displayName,
            role: member.role,
            joinedAt: member.createdAt,
        }));
    }
    async removeMember(householdId, memberId) {
        const member = await this.dataSource.manager.findOneBy(household_member_entity_1.HouseholdMember, {
            id: memberId,
            householdId,
        });
        if (!member)
            throw new common_1.NotFoundException();
        if (member.role === household_role_enum_1.HouseholdRole.OWNER)
            throw new common_1.ConflictException('The owner cannot be removed');
        await this.dataSource.manager.remove(member);
    }
    async leave(householdId, userId) {
        const member = await this.dataSource.manager.findOneBy(household_member_entity_1.HouseholdMember, {
            householdId,
            userId,
        });
        if (!member)
            throw new common_1.NotFoundException();
        if (member.role === household_role_enum_1.HouseholdRole.OWNER)
            throw new common_1.ConflictException('The owner cannot leave');
        await this.dataSource.manager.remove(member);
    }
    async remove(householdId, confirmName) {
        const household = await this.dataSource.manager.findOneByOrFail(household_entity_1.Household, {
            id: householdId,
        });
        if (confirmName !== household.name)
            throw new common_1.BadRequestException('Confirmation name does not match');
        await this.dataSource.manager.delete(household_entity_1.Household, { id: householdId });
    }
};
exports.HouseholdsService = HouseholdsService;
exports.HouseholdsService = HouseholdsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeorm_1.DataSource])
], HouseholdsService);
//# sourceMappingURL=households.service.js.map