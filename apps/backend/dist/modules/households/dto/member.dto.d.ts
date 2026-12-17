import { HouseholdRole } from '../enums/household-role.enum';
export declare class MemberResponseDto {
    id: string;
    userId: string;
    displayName: string;
    role: HouseholdRole;
    joinedAt: Date;
}
