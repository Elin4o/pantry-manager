import { HouseholdRole } from '../enums/household-role.enum';

export class HouseholdSummaryDto {
  id!: string;
  name!: string;
  role!: HouseholdRole;
}
