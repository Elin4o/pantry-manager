import { AppBaseEntity } from '../../../common/entities/app-base.entity';
import { HouseholdMember } from '../../households/entities/household-member.entity';
export declare class User extends AppBaseEntity {
    email: string;
    passwordHash: string;
    displayName: string;
    memberships: HouseholdMember[];
}
