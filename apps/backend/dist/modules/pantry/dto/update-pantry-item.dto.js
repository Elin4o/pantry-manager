"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdatePantryItemDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const create_pantry_item_dto_1 = require("./create-pantry-item.dto");
class UpdatePantryItemDto extends (0, swagger_1.PartialType)(create_pantry_item_dto_1.CreatePantryItemDto, {
    skipNullProperties: false,
}) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdatePantryItemDto = UpdatePantryItemDto;
//# sourceMappingURL=update-pantry-item.dto.js.map