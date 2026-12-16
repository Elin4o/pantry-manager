import { DataSource } from 'typeorm';
import { Household } from './entities/household.entity';
import { CreateHouseholdDto } from './dto/create-household.dto';
import { HouseholdSummaryDto } from './dto/household-summary.dto';
export declare class HouseholdsService {
    private readonly dataSource;
    constructor(dataSource: DataSource);
    findMine(userId: string): Promise<HouseholdSummaryDto[]>;
    findOne(id: string): Promise<Household>;
    create(userId: string, dto: CreateHouseholdDto): Promise<Household>;
    rename(id: string, name: string): Promise<Household>;
    delete(id: string, name: string): Promise<void>;
}
