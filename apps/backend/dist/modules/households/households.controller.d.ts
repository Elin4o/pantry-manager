import { HouseholdsService } from './households.service';
import type { AuthUser } from '../auth/guards/jwt-auth.guard';
import { CreateHouseholdDto } from './dto/create-household.dto';
import { HouseholdSummaryDto } from './dto/household-summary.dto';
import { HouseholdResponseDto } from './dto/household-response.dto';
export declare class HouseholdsController {
    private readonly householdsService;
    constructor(householdsService: HouseholdsService);
    findMine(user: AuthUser): Promise<HouseholdSummaryDto[]>;
    create(user: AuthUser, dto: CreateHouseholdDto): Promise<HouseholdResponseDto>;
    findOne(householdId: string): Promise<HouseholdResponseDto>;
    rename(householdId: string, dto: CreateHouseholdDto): Promise<HouseholdResponseDto>;
    delete(householdId: string, dto: CreateHouseholdDto): Promise<void>;
}
