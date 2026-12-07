import { AppBaseEntity } from '../../../common/entities/app-base.entity';
import { User } from '../../users/entities/user.entity';
export declare class RefreshToken extends AppBaseEntity {
    userId: string;
    user: User;
    tokenHash: string;
    expiresAt: Date;
}
