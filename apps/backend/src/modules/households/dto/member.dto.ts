import { HouseholdRole } from '../enums/household-role.enum';

export class MemberResponseDto {
  id!: string;
  userId!: string;
  displayName!: string;
  role!: HouseholdRole;
  joinedAt!: Date;
}
