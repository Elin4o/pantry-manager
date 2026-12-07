import { Unit } from '../../../common/enums/unit.enum';
import { StorageLocation } from '../enums/storage-location.enum';
import { ItemStatus } from '../enums/item-status.enum';
import { Category } from '../enums/category.enum';
import { AppBaseEntity } from '../../../common/entities/app-base.entity';
import { User } from '../../users/entities/user.entity';
import { Household } from '../../households/entities/household.entity';
export declare class PantryItem extends AppBaseEntity {
    householdId: string;
    household: Household;
    name: string;
    category: Category;
    quantity: number;
    unit: Unit;
    packageSize: number | null;
    packageUnit: Unit | null;
    location: StorageLocation;
    expirationDate: string | null;
    status: ItemStatus;
    statusChangedAt: Date | null;
    createdById: string | null;
    createdBy: User | null;
}
