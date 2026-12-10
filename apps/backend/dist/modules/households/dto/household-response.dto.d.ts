import { Household } from '../entities/household.entity';
declare const HouseholdResponseDto_base: import("@nestjs/common", { with: { "resolution-mode": "import" } }).Type<Omit<Household, "members">>;
export declare class HouseholdResponseDto extends HouseholdResponseDto_base {
}
export {};
