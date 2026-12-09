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
exports.ShoppingList = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const app_base_entity_1 = require("../../../common/entities/app-base.entity");
const household_entity_1 = require("../../households/entities/household.entity");
const shopping_list_item_entity_1 = require("./shopping-list-item.entity");
let ShoppingList = class ShoppingList extends app_base_entity_1.AppBaseEntity {
    householdId;
    household;
    name;
    items;
    static _OPENAPI_METADATA_FACTORY() {
        return { householdId: { required: true, type: () => String }, household: { required: true, type: () => require("../../households/entities/household.entity").Household }, name: { required: true, type: () => String }, items: { required: true, type: () => [require("./shopping-list-item.entity").ShoppingListItem] } };
    }
};
exports.ShoppingList = ShoppingList;
__decorate([
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], ShoppingList.prototype, "householdId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => household_entity_1.Household, { nullable: false, onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)(),
    __metadata("design:type", household_entity_1.Household)
], ShoppingList.prototype, "household", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 100 }),
    __metadata("design:type", String)
], ShoppingList.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => shopping_list_item_entity_1.ShoppingListItem, (i) => i.shoppingList),
    __metadata("design:type", Array)
], ShoppingList.prototype, "items", void 0);
exports.ShoppingList = ShoppingList = __decorate([
    (0, typeorm_1.Entity)('shopping_lists')
], ShoppingList);
//# sourceMappingURL=shopping-list.entity.js.map