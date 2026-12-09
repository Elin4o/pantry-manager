import { Transform } from 'class-transformer';
import {
  IsEnum,
  IsIn,
  IsISO8601,
  IsNumber,
  IsOptional,
  IsString,
  Length,
  Matches,
  Max,
  Min,
  ValidateIf,
} from 'class-validator';
import { Unit } from '../../../common/enums/unit.enum';
import { Category } from '../enums/category.enum';
import { StorageLocation } from '../enums/storage-location.enum';

export class CreatePantryItemDto {
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @Length(1, 120)
  name!: string;

  @ValidateIf((_, v) => v !== undefined)
  @IsEnum(Category)
  category?: Category;

  @IsNumber({ maxDecimalPlaces: 3 })
  @Min(0)
  @Max(9_999_999)
  quantity!: number;

  @IsEnum(Unit)
  unit!: Unit;

  @IsOptional()
  @IsNumber({ maxDecimalPlaces: 3 })
  @Min(0.001)
  @Max(9_999_999)
  packageSize?: number | null;

  @IsOptional()
  @IsIn([Unit.G, Unit.KG, Unit.ML, Unit.L])
  packageUnit?: Unit | null;

  @ValidateIf((_, v) => v !== undefined)
  @IsEnum(StorageLocation)
  location?: StorageLocation;

  @IsOptional()
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  @IsISO8601({ strict: true })
  expirationDate?: string | null;
}
