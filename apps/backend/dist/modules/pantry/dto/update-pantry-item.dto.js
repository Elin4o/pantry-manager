"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdatePantryItemDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_pantry_item_dto_1 = require("./create-pantry-item.dto");
class UpdatePantryItemDto extends (0, mapped_types_1.PartialType)(create_pantry_item_dto_1.CreatePantryItemDto, {
    skipNullProperties: false,
}) {
}
exports.UpdatePantryItemDto = UpdatePantryItemDto;
//# sourceMappingURL=update-pantry-item.dto.js.map