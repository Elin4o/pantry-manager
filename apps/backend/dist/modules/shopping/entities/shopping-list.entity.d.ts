import { AppBaseEntity } from '../../../common/entities/app-base.entity';
import { Household } from '../../households/entities/household.entity';
import { ShoppingListItem } from './shopping-list-item.entity';
export declare class ShoppingList extends AppBaseEntity {
    householdId: string;
    household: Household;
    name: string;
    items: ShoppingListItem[];
}
