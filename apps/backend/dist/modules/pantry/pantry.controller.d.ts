import type { AuthUser } from '../auth/guards/jwt-auth.guard';
import { ChangeStatusDto } from './dto/change-status.dto';
import { CreatePantryItemDto } from './dto/create-pantry-item.dto';
import { PantryQueryDto } from './dto/pantry-query.dto';
import { UpdatePantryItemDto } from './dto/update-pantry-item.dto';
import { PantryService } from './pantry.service';
import { PantryItemResponseDto, PantryListResponseDto } from './dto/pantry-response.dto';
export declare class PantryController {
    private readonly pantry;
    constructor(pantry: PantryService);
    findAll(householdId: string, query: PantryQueryDto): Promise<PantryListResponseDto>;
    create(householdId: string, user: AuthUser, dto: CreatePantryItemDto): Promise<PantryItemResponseDto>;
    findOne(householdId: string, id: string): Promise<PantryItemResponseDto>;
    update(householdId: string, id: string, dto: UpdatePantryItemDto): Promise<PantryItemResponseDto>;
    changeStatus(householdId: string, id: string, dto: ChangeStatusDto): Promise<PantryItemResponseDto>;
    remove(householdId: string, id: string): Promise<void>;
}
export declare class MyPantryController {
    private readonly pantry;
    constructor(pantry: PantryService);
    findAll(user: AuthUser, query: PantryQueryDto): Promise<PantryListResponseDto>;
}
