import type { AuthUser } from '../auth/guards/jwt-auth.guard';
import { ChangeStatusDto } from './dto/change-status.dto';
import { CreatePantryItemDto } from './dto/create-pantry-item.dto';
import { PantryQueryDto } from './dto/pantry-query.dto';
import { UpdatePantryItemDto } from './dto/update-pantry-item.dto';
import { PantryService } from './pantry.service';
export declare class PantryController {
    private readonly pantry;
    constructor(pantry: PantryService);
    findAll(householdId: string, query: PantryQueryDto): Promise<{
        data: import("./entities/pantry-item.entity").PantryItem[];
        total: number;
        page: number;
        limit: number;
    }>;
    create(householdId: string, user: AuthUser, dto: CreatePantryItemDto): Promise<import("./entities/pantry-item.entity").PantryItem>;
    findOne(householdId: string, id: string): Promise<import("./entities/pantry-item.entity").PantryItem>;
    update(householdId: string, id: string, dto: UpdatePantryItemDto): Promise<import("./entities/pantry-item.entity").PantryItem>;
    changeStatus(householdId: string, id: string, dto: ChangeStatusDto): Promise<import("./entities/pantry-item.entity").PantryItem>;
    remove(householdId: string, id: string): Promise<void>;
}
export declare class MyPantryController {
    private readonly pantry;
    constructor(pantry: PantryService);
    findAll(user: AuthUser, query: PantryQueryDto): Promise<{
        data: import("./entities/pantry-item.entity").PantryItem[];
        total: number;
        page: number;
        limit: number;
    }>;
}
