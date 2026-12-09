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
exports.PantryItem = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const unit_enum_1 = require("../../../common/enums/unit.enum");
const storage_location_enum_1 = require("../enums/storage-location.enum");
const item_status_enum_1 = require("../enums/item-status.enum");
const category_enum_1 = require("../enums/category.enum");
const decimal_transformer_1 = require("../../../common/transformers/decimal.transformer");
const app_base_entity_1 = require("../../../common/entities/app-base.entity");
const user_entity_1 = require("../../users/entities/user.entity");
const household_entity_1 = require("../../households/entities/household.entity");
let PantryItem = class PantryItem extends app_base_entity_1.AppBaseEntity {
    householdId;
    household;
    name;
    category;
    quantity;
    unit;
    packageSize;
    packageUnit;
    location;
    expirationDate;
    status;
    statusChangedAt;
    createdById;
    createdBy;
    static _OPENAPI_METADATA_FACTORY() {
        return { householdId: { required: true, type: () => String }, household: { required: true, type: () => require("../../households/entities/household.entity").Household }, name: { required: true, type: () => String }, category: { required: true, enum: require("../enums/category.enum").Category }, quantity: { required: true, type: () => Number }, unit: { required: true, enum: require("../../../common/enums/unit.enum").Unit }, packageSize: { required: true, type: () => Number, nullable: true }, packageUnit: { required: true, nullable: true, enum: require("../../../common/enums/unit.enum").Unit }, location: { required: true, enum: require("../enums/storage-location.enum").StorageLocation }, expirationDate: { required: true, type: () => String, nullable: true }, status: { required: true, enum: require("../enums/item-status.enum").ItemStatus }, statusChangedAt: { required: true, type: () => Date, nullable: true }, createdById: { required: true, type: () => String, nullable: true }, createdBy: { required: true, type: () => require("../../users/entities/user.entity").User, nullable: true } };
    }
};
exports.PantryItem = PantryItem;
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], PantryItem.prototype, "householdId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => household_entity_1.Household, { nullable: false, onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)(),
    __metadata("design:type", household_entity_1.Household)
], PantryItem.prototype, "household", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 120 }),
    __metadata("design:type", String)
], PantryItem.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: category_enum_1.Category, default: category_enum_1.Category.OTHER }),
    __metadata("design:type", String)
], PantryItem.prototype, "category", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'numeric',
        precision: 10,
        scale: 3,
        transformer: decimal_transformer_1.decimalTransformer,
    }),
    __metadata("design:type", Number)
], PantryItem.prototype, "quantity", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: unit_enum_1.Unit }),
    __metadata("design:type", String)
], PantryItem.prototype, "unit", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'numeric',
        precision: 10,
        scale: 3,
        nullable: true,
        transformer: decimal_transformer_1.decimalTransformer,
    }),
    __metadata("design:type", Object)
], PantryItem.prototype, "packageSize", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: unit_enum_1.Unit, nullable: true }),
    __metadata("design:type", Object)
], PantryItem.prototype, "packageUnit", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: storage_location_enum_1.StorageLocation,
        default: storage_location_enum_1.StorageLocation.PANTRY,
    }),
    __metadata("design:type", String)
], PantryItem.prototype, "location", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], PantryItem.prototype, "expirationDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: item_status_enum_1.ItemStatus, default: item_status_enum_1.ItemStatus.ACTIVE }),
    __metadata("design:type", String)
], PantryItem.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], PantryItem.prototype, "statusChangedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], PantryItem.prototype, "createdById", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, { nullable: true, onDelete: 'SET NULL' }),
    (0, typeorm_1.JoinColumn)(),
    __metadata("design:type", Object)
], PantryItem.prototype, "createdBy", void 0);
exports.PantryItem = PantryItem = __decorate([
    (0, typeorm_1.Entity)('pantry_items'),
    (0, typeorm_1.Index)(['householdId', 'status', 'expirationDate']),
    (0, typeorm_1.Check)('"quantity" >= 0')
], PantryItem);
//# sourceMappingURL=pantry-item.entity.js.map