import { OmitType } from '@nestjs/swagger';
import { PantryItem } from '../entities/pantry-item.entity';

export class PantryItemResponseDto extends OmitType(PantryItem, [
  'household',
  'createdBy',
] as const) {}

export class PantryListResponseDto {
  data!: PantryItemResponseDto[];
  total!: number;
  page!: number;
  limit!: number;
}
