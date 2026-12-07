import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HouseholdMember } from './entities/household-member.entity';
import { Household } from './entities/household.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Household, HouseholdMember])],
})
export class HouseholdsModule {}
