import type { AuthUser } from '../auth/guards/jwt-auth.guard';
import { CreateListItemDto } from './dto/create-list-item.dto';
import { CreateShoppingListDto } from './dto/create-shopping-list.dto';
import { UpdateListItemDto } from './dto/update-list-item.dto';
import { ShoppingService } from './shopping.service';
export declare class ShoppingController {
    private readonly shopping;
    constructor(shopping: ShoppingService);
    findLists(householdId: string): Promise<import("./entities/shopping-list.entity").ShoppingList[]>;
    createList(householdId: string, dto: CreateShoppingListDto): Promise<import("./entities/shopping-list.entity").ShoppingList>;
    findList(householdId: string, listId: string): Promise<import("./entities/shopping-list.entity").ShoppingList>;
    renameList(householdId: string, listId: string, dto: CreateShoppingListDto): Promise<import("./entities/shopping-list.entity").ShoppingList>;
    removeList(householdId: string, listId: string): Promise<void>;
    addItem(householdId: string, listId: string, dto: CreateListItemDto): Promise<import("./entities/shopping-list-item.entity").ShoppingListItem>;
    updateItem(householdId: string, listId: string, itemId: string, dto: UpdateListItemDto): Promise<import("./entities/shopping-list-item.entity").ShoppingListItem>;
    removeItem(householdId: string, listId: string, itemId: string): Promise<void>;
    transfer(householdId: string, listId: string, user: AuthUser): Promise<{
        transferred: number;
    }>;
}
