import type { AuthUser } from '../auth/guards/jwt-auth.guard';
import { CreateListItemDto } from './dto/create-list-item.dto';
import { CreateShoppingListDto } from './dto/create-shopping-list.dto';
import { UpdateListItemDto } from './dto/update-list-item.dto';
import { ShoppingService } from './shopping.service';
import { ShoppingListDetailDto, ShoppingListItemResponseDto, ShoppingListResponseDto, TransferResultDto } from './dto/shopping-response.dto';
export declare class ShoppingController {
    private readonly shopping;
    constructor(shopping: ShoppingService);
    findLists(householdId: string): Promise<ShoppingListResponseDto[]>;
    createList(householdId: string, dto: CreateShoppingListDto): Promise<ShoppingListResponseDto>;
    findList(householdId: string, listId: string): Promise<ShoppingListDetailDto>;
    renameList(householdId: string, listId: string, dto: CreateShoppingListDto): Promise<ShoppingListResponseDto>;
    removeList(householdId: string, listId: string): Promise<void>;
    addItem(householdId: string, listId: string, dto: CreateListItemDto): Promise<ShoppingListItemResponseDto>;
    updateItem(householdId: string, listId: string, itemId: string, dto: UpdateListItemDto): Promise<ShoppingListItemResponseDto>;
    removeItem(householdId: string, listId: string, itemId: string): Promise<void>;
    transfer(householdId: string, listId: string, user: AuthUser): Promise<TransferResultDto>;
}
