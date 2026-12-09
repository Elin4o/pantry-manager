import { Category } from '../enums/category.enum';
import { ItemStatus } from '../enums/item-status.enum';
import { StorageLocation } from '../enums/storage-location.enum';
export declare class PantryQueryDto {
    status?: ItemStatus;
    category?: Category;
    location?: StorageLocation;
    search?: string;
    expiringInDays?: number;
    page?: number;
    limit?: number;
}
