import { Unit } from '../../../common/enums/unit.enum';
import { Category } from '../enums/category.enum';
import { StorageLocation } from '../enums/storage-location.enum';
export declare class CreatePantryItemDto {
    name: string;
    category?: Category;
    quantity: number;
    unit: Unit;
    packageSize?: number | null;
    packageUnit?: Unit | null;
    location?: StorageLocation;
    expirationDate?: string | null;
}
