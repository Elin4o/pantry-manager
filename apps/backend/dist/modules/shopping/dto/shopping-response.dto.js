"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransferResultDto = exports.ShoppingListDetailDto = exports.ShoppingListResponseDto = exports.ShoppingListItemResponseDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const shopping_list_item_entity_1 = require("../entities/shopping-list-item.entity");
const shopping_list_entity_1 = require("../entities/shopping-list.entity");
class ShoppingListItemResponseDto extends (0, swagger_1.OmitType)(shopping_list_item_entity_1.ShoppingListItem, [
    'shoppingList',
]) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.ShoppingListItemResponseDto = ShoppingListItemResponseDto;
class ShoppingListResponseDto extends (0, swagger_1.OmitType)(shopping_list_entity_1.ShoppingList, [
    'household',
    'items',
]) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.ShoppingListResponseDto = ShoppingListResponseDto;
class ShoppingListDetailDto extends ShoppingListResponseDto {
    items;
    static _OPENAPI_METADATA_FACTORY() {
        return { items: { required: true, type: () => [require("./shopping-response.dto").ShoppingListItemResponseDto] } };
    }
}
exports.ShoppingListDetailDto = ShoppingListDetailDto;
class TransferResultDto {
    transferred;
    static _OPENAPI_METADATA_FACTORY() {
        return { transferred: { required: true, type: () => Number } };
    }
}
exports.TransferResultDto = TransferResultDto;
//# sourceMappingURL=shopping-response.dto.js.map