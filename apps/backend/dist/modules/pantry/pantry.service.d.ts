import { Repository } from 'typeorm';
import { CreatePantryItemDto } from './dto/create-pantry-item.dto';
import { PantryQueryDto } from './dto/pantry-query.dto';
import { UpdatePantryItemDto } from './dto/update-pantry-item.dto';
import { PantryItem } from './entities/pantry-item.entity';
import { ItemStatus } from './enums/item-status.enum';
export declare class PantryService {
    private readonly items;
    constructor(items: Repository<PantryItem>);
    findAll(scope: {
        householdId: string;
    } | {
        userId: string;
    }, query: PantryQueryDto): Promise<{
        data: PantryItem[];
        total: number;
        page: number;
        limit: number;
    }>;
    findOne(householdId: string, id: string): Promise<PantryItem>;
    create(householdId: string, userId: string, dto: CreatePantryItemDto): Promise<PantryItem>;
    update(householdId: string, id: string, dto: UpdatePantryItemDto): Promise<PantryItem>;
    changeStatus(householdId: string, id: string, status: ItemStatus): Promise<PantryItem>;
    remove(householdId: string, id: string): Promise<void>;
    private checkPackage;
}
