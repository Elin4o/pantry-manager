import { IsEnum } from 'class-validator';
import { ItemStatus } from '../enums/item-status.enum';

export class ChangeStatusDto {
  @IsEnum(ItemStatus)
  status!: ItemStatus;
}
