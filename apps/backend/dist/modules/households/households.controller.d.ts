import { HouseholdsService } from './households.service';
import type { AuthUser } from '../auth/guards/jwt-auth.guard';
import { CreateHouseholdDto } from './dto/create-household.dto';
export declare class HouseholdsController {
    private readonly householdsService;
    constructor(householdsService: HouseholdsService);
    findMine(user: AuthUser): Promise<{
        id: string;
        name: string;
        role: import("./enums/household-role.enum").HouseholdRole;
    }[]>;
    create(user: AuthUser, dto: CreateHouseholdDto): Promise<void>;
    findOne(householdId: string): Promise<import("./entities/household.entity").Household>;
}
