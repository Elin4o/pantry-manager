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
exports.ShoppingService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
const pantry_item_entity_1 = require("../pantry/entities/pantry-item.entity");
const shopping_list_item_entity_1 = require("./entities/shopping-list-item.entity");
const shopping_list_entity_1 = require("./entities/shopping-list.entity");
let ShoppingService = class ShoppingService {
    dataSource;
    constructor(dataSource) {
        this.dataSource = dataSource;
    }
    get manager() {
        return this.dataSource.manager;
    }
    findLists(householdId) {
        return this.manager.find(shopping_list_entity_1.ShoppingList, {
            where: { householdId },
            order: { createdAt: 'DESC' },
        });
    }
    async findList(householdId, listId) {
        const list = await this.manager.findOne(shopping_list_entity_1.ShoppingList, {
            where: { id: listId, householdId },
            relations: { items: true },
            order: { items: { isCompleted: 'ASC', createdAt: 'ASC' } },
        });
        if (!list)
            throw new common_1.NotFoundException();
        return list;
    }
    createList(householdId, dto) {
        return this.manager.save(this.manager.create(shopping_list_entity_1.ShoppingList, { householdId, name: dto.name }));
    }
    async renameList(householdId, listId, dto) {
        const list = await this.getList(householdId, listId);
        list.name = dto.name;
        return this.manager.save(list);
    }
    async removeList(householdId, listId) {
        const list = await this.getList(householdId, listId);
        await this.manager.remove(list);
    }
    async addItem(householdId, listId, dto) {
        await this.getList(householdId, listId);
        return this.manager.save(this.manager.create(shopping_list_item_entity_1.ShoppingListItem, { ...dto, shoppingListId: listId }));
    }
    async updateItem(householdId, listId, itemId, dto) {
        const item = await this.getItem(householdId, listId, itemId);
        Object.assign(item, Object.fromEntries(Object.entries(dto).filter(([, v]) => v !== undefined)));
        return this.manager.save(item);
    }
    async removeItem(householdId, listId, itemId) {
        const item = await this.getItem(householdId, listId, itemId);
        await this.manager.remove(item);
    }
    async transferCompleted(householdId, listId, userId) {
        await this.getList(householdId, listId);
        return this.dataSource.transaction(async (manager) => {
            const done = await manager.find(shopping_list_item_entity_1.ShoppingListItem, {
                where: { shoppingListId: listId, isCompleted: true },
                lock: { mode: 'pessimistic_write' },
            });
            if (done.length === 0)
                return { transferred: 0 };
            await manager.save(done.map((i) => manager.create(pantry_item_entity_1.PantryItem, {
                householdId,
                name: i.name,
                quantity: i.quantity,
                unit: i.unit,
                createdById: userId,
            })));
            await manager.remove(done);
            return { transferred: done.length };
        });
    }
    async getList(householdId, listId) {
        const list = await this.manager.findOneBy(shopping_list_entity_1.ShoppingList, {
            id: listId,
            householdId,
        });
        if (!list)
            throw new common_1.NotFoundException();
        return list;
    }
    async getItem(householdId, listId, itemId) {
        await this.getList(householdId, listId);
        const item = await this.manager.findOneBy(shopping_list_item_entity_1.ShoppingListItem, {
            id: itemId,
            shoppingListId: listId,
        });
        if (!item)
            throw new common_1.NotFoundException();
        return item;
    }
};
exports.ShoppingService = ShoppingService;
exports.ShoppingService = ShoppingService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeorm_1.DataSource])
], ShoppingService);
//# sourceMappingURL=shopping.service.js.map