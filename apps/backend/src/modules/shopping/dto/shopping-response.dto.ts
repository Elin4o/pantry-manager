import { OmitType } from '@nestjs/swagger';
import { ShoppingListItem } from '../entities/shopping-list-item.entity';
import { ShoppingList } from '../entities/shopping-list.entity';

export class ShoppingListItemResponseDto extends OmitType(ShoppingListItem, [
  'shoppingList',
] as const) {}

export class ShoppingListResponseDto extends OmitType(ShoppingList, [
  'household',
  'items',
] as const) {}

export class ShoppingListDetailDto extends ShoppingListResponseDto {
  items!: ShoppingListItemResponseDto[];
}

export class TransferResultDto {
  transferred!: number;
}
