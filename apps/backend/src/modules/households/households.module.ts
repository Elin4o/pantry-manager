import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HouseholdMember } from './entities/household-member.entity';
import { Household } from './entities/household.entity';
import { HouseholdsService } from './households.service';
import { HouseholdsController } from './households.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Household, HouseholdMember])],
  providers: [HouseholdsService],
  controllers: [HouseholdsController],
  exports: [TypeOrmModule],
})
export class HouseholdsModule {}
