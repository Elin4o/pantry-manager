import { DataSource } from 'typeorm';
import { CreateListItemDto } from './dto/create-list-item.dto';
import { CreateShoppingListDto } from './dto/create-shopping-list.dto';
import { UpdateListItemDto } from './dto/update-list-item.dto';
import { ShoppingListItem } from './entities/shopping-list-item.entity';
import { ShoppingList } from './entities/shopping-list.entity';
export declare class ShoppingService {
    private readonly dataSource;
    constructor(dataSource: DataSource);
    private get manager();
    findLists(householdId: string): Promise<ShoppingList[]>;
    findList(householdId: string, listId: string): Promise<ShoppingList>;
    createList(householdId: string, dto: CreateShoppingListDto): Promise<ShoppingList>;
    renameList(householdId: string, listId: string, dto: CreateShoppingListDto): Promise<ShoppingList>;
    removeList(householdId: string, listId: string): Promise<void>;
    addItem(householdId: string, listId: string, dto: CreateListItemDto): Promise<ShoppingListItem>;
    updateItem(householdId: string, listId: string, itemId: string, dto: UpdateListItemDto): Promise<ShoppingListItem>;
    removeItem(householdId: string, listId: string, itemId: string): Promise<void>;
    transferCompleted(householdId: string, listId: string, userId: string): Promise<{
        transferred: number;
    }>;
    private getList;
    private getItem;
}
