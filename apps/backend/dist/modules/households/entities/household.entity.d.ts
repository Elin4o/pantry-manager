import { AppBaseEntity } from '../../../common/entities/app-base.entity';
import { HouseholdMember } from './household-member.entity';
export declare class Household extends AppBaseEntity {
    name: string;
    members: HouseholdMember[];
}
