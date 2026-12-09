import { Transform } from 'class-transformer';
import {
  IsEnum,
  IsNumber,
  IsString,
  Length,
  Max,
  Min,
  ValidateIf,
} from 'class-validator';
import { Unit } from '../../../common/enums/unit.enum';

export class CreateListItemDto {
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @Length(1, 120)
  name!: string;

  @ValidateIf((_, v) => v !== undefined)
  @IsNumber({ maxDecimalPlaces: 3 })
  @Min(0.001)
  @Max(9_999_999)
  quantity?: number;

  @ValidateIf((_, v) => v !== undefined)
  @IsEnum(Unit)
  unit?: Unit;
}
