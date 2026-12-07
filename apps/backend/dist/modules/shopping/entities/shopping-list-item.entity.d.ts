import { Unit } from '../../../common/enums/unit.enum';
import { AppBaseEntity } from '../../../common/entities/app-base.entity';
import { ShoppingList } from './shopping-list.entity';
export declare class ShoppingListItem extends AppBaseEntity {
    shoppingListId: string;
    shoppingList: ShoppingList;
    name: string;
    quantity: number;
    unit: Unit;
    isCompleted: boolean;
}
