import { HouseholdRole } from '../enums/household-role.enum';
import { AppBaseEntity } from '../../../common/entities/app-base.entity';
import { User } from '../../users/entities/user.entity';
import { Household } from './household.entity';
export declare class HouseholdMember extends AppBaseEntity {
    userId: string;
    householdId: string;
    user: User;
    household: Household;
    role: HouseholdRole;
}
