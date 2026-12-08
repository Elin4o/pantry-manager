import { DataSource } from 'typeorm';
import { Household } from './entities/household.entity';
import { CreateHouseholdDto } from './dto/create-household.dto';
import { HouseholdRole } from './enums/household-role.enum';
export declare class HouseholdsService {
    private readonly dataSource;
    constructor(dataSource: DataSource);
    findMine(userId: string): Promise<{
        id: string;
        name: string;
        role: HouseholdRole;
    }[]>;
    findOne(id: string): Promise<Household>;
    create(userId: string, dto: CreateHouseholdDto): Promise<void>;
}
