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
exports.CreatePantryItemDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const unit_enum_1 = require("../../../common/enums/unit.enum");
const category_enum_1 = require("../enums/category.enum");
const storage_location_enum_1 = require("../enums/storage-location.enum");
class CreatePantryItemDto {
    name;
    category;
    quantity;
    unit;
    packageSize;
    packageUnit;
    location;
    expirationDate;
    static _OPENAPI_METADATA_FACTORY() {
        return { name: { required: true, type: () => String, minLength: 1, maxLength: 120 }, category: { required: false, enum: require("../enums/category.enum").Category }, quantity: { required: true, type: () => Number, minimum: 0, maximum: 9999999 }, unit: { required: true, enum: require("../../../common/enums/unit.enum").Unit }, packageSize: { required: false, type: () => Number, nullable: true, minimum: 0.001, maximum: 9999999 }, packageUnit: { required: false, nullable: true, enum: require("../../../common/enums/unit.enum").Unit, enum: [unit_enum_1.Unit.G, unit_enum_1.Unit.KG, unit_enum_1.Unit.ML, unit_enum_1.Unit.L] }, location: { required: false, enum: require("../enums/storage-location.enum").StorageLocation }, expirationDate: { required: false, type: () => String, nullable: true, pattern: "^\\d{4}-\\d{2}-\\d{2}$" } };
    }
}
exports.CreatePantryItemDto = CreatePantryItemDto;
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => typeof value === 'string' ? value.trim() : value),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 120),
    __metadata("design:type", String)
], CreatePantryItemDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_, v) => v !== undefined),
    (0, class_validator_1.IsEnum)(category_enum_1.Category),
    __metadata("design:type", String)
], CreatePantryItemDto.prototype, "category", void 0);
__decorate([
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 3 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(9_999_999),
    __metadata("design:type", Number)
], CreatePantryItemDto.prototype, "quantity", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(unit_enum_1.Unit),
    __metadata("design:type", String)
], CreatePantryItemDto.prototype, "unit", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 3 }),
    (0, class_validator_1.Min)(0.001),
    (0, class_validator_1.Max)(9_999_999),
    __metadata("design:type", Object)
], CreatePantryItemDto.prototype, "packageSize", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)([unit_enum_1.Unit.G, unit_enum_1.Unit.KG, unit_enum_1.Unit.ML, unit_enum_1.Unit.L]),
    __metadata("design:type", Object)
], CreatePantryItemDto.prototype, "packageUnit", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_, v) => v !== undefined),
    (0, class_validator_1.IsEnum)(storage_location_enum_1.StorageLocation),
    __metadata("design:type", String)
], CreatePantryItemDto.prototype, "location", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^\d{4}-\d{2}-\d{2}$/),
    (0, class_validator_1.IsISO8601)({ strict: true }),
    __metadata("design:type", Object)
], CreatePantryItemDto.prototype, "expirationDate", void 0);
//# sourceMappingURL=create-pantry-item.dto.js.map