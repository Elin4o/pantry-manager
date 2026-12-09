import { PartialType } from '@nestjs/mapped-types';
import { IsBoolean, ValidateIf } from 'class-validator';
import { CreateListItemDto } from './create-list-item.dto';

export class UpdateListItemDto extends PartialType(CreateListItemDto, {
  skipNullProperties: false,
}) {
  @ValidateIf((_, v) => v !== undefined)
  @IsBoolean()
  isCompleted?: boolean;
}
