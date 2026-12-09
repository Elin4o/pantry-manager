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
exports.ShoppingListItem = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const unit_enum_1 = require("../../../common/enums/unit.enum");
const decimal_transformer_1 = require("../../../common/transformers/decimal.transformer");
const app_base_entity_1 = require("../../../common/entities/app-base.entity");
const shopping_list_entity_1 = require("./shopping-list.entity");
let ShoppingListItem = class ShoppingListItem extends app_base_entity_1.AppBaseEntity {
    shoppingListId;
    shoppingList;
    name;
    quantity;
    unit;
    isCompleted;
    static _OPENAPI_METADATA_FACTORY() {
        return { shoppingListId: { required: true, type: () => String }, shoppingList: { required: true, type: () => require("./shopping-list.entity").ShoppingList }, name: { required: true, type: () => String }, quantity: { required: true, type: () => Number }, unit: { required: true, enum: require("../../../common/enums/unit.enum").Unit }, isCompleted: { required: true, type: () => Boolean } };
    }
};
exports.ShoppingListItem = ShoppingListItem;
__decorate([
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], ShoppingListItem.prototype, "shoppingListId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => shopping_list_entity_1.ShoppingList, (l) => l.items, {
        nullable: false,
        onDelete: 'CASCADE',
    }),
    (0, typeorm_1.JoinColumn)(),
    __metadata("design:type", shopping_list_entity_1.ShoppingList)
], ShoppingListItem.prototype, "shoppingList", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 120 }),
    __metadata("design:type", String)
], ShoppingListItem.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'numeric',
        precision: 10,
        scale: 3,
        default: 1,
        transformer: decimal_transformer_1.decimalTransformer,
    }),
    __metadata("design:type", Number)
], ShoppingListItem.prototype, "quantity", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: unit_enum_1.Unit, default: unit_enum_1.Unit.PIECE }),
    __metadata("design:type", String)
], ShoppingListItem.prototype, "unit", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], ShoppingListItem.prototype, "isCompleted", void 0);
exports.ShoppingListItem = ShoppingListItem = __decorate([
    (0, typeorm_1.Entity)('shopping_list_items'),
    (0, typeorm_1.Check)('"quantity" > 0')
], ShoppingListItem);
//# sourceMappingURL=shopping-list-item.entity.js.map