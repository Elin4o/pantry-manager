import { ShoppingListItem } from '../entities/shopping-list-item.entity';
import { ShoppingList } from '../entities/shopping-list.entity';
declare const ShoppingListItemResponseDto_base: import("@nestjs/common", { with: { "resolution-mode": "import" } }).Type<Omit<ShoppingListItem, "shoppingList">>;
export declare class ShoppingListItemResponseDto extends ShoppingListItemResponseDto_base {
}
declare const ShoppingListResponseDto_base: import("@nestjs/common", { with: { "resolution-mode": "import" } }).Type<Omit<ShoppingList, "household" | "items">>;
export declare class ShoppingListResponseDto extends ShoppingListResponseDto_base {
}
export declare class ShoppingListDetailDto extends ShoppingListResponseDto {
    items: ShoppingListItemResponseDto[];
}
export declare class TransferResultDto {
    transferred: number;
}
export {};
