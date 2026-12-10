import { OmitType } from '@nestjs/swagger';
import { Household } from '../entities/household.entity';

export class HouseholdResponseDto extends OmitType(Household, [
  'members',
] as const) {}
