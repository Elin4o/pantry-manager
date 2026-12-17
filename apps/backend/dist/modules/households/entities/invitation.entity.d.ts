import { AppBaseEntity } from '../../../common/entities/app-base.entity';
import { User } from '../../users/entities/user.entity';
import { Household } from './household.entity';
export declare class Invitation extends AppBaseEntity {
    householdId: string;
    household: Household;
    createdById: string | null;
    createdBy: User | null;
    tokenHash: string;
    maxUses: number;
    usedCount: number;
    expiresAt: Date;
    revokedAt: Date | null;
}
