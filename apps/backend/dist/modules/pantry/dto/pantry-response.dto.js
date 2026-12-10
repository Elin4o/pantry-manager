"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PantryListResponseDto = exports.PantryItemResponseDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const pantry_item_entity_1 = require("../entities/pantry-item.entity");
class PantryItemResponseDto extends (0, swagger_1.OmitType)(pantry_item_entity_1.PantryItem, [
    'household',
    'createdBy',
]) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.PantryItemResponseDto = PantryItemResponseDto;
class PantryListResponseDto {
    data;
    total;
    page;
    limit;
    static _OPENAPI_METADATA_FACTORY() {
        return { data: { required: true, type: () => [require("./pantry-response.dto").PantryItemResponseDto] }, total: { required: true, type: () => Number }, page: { required: true, type: () => Number }, limit: { required: true, type: () => Number } };
    }
}
exports.PantryListResponseDto = PantryListResponseDto;
//# sourceMappingURL=pantry-response.dto.js.map