import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HouseholdMember } from './entities/household-member.entity';
import { Household } from './entities/household.entity';
import { HouseholdsService } from './households.service';
import { HouseholdsController } from './households.controller';
import { Invitation } from './entities/invitation.entity';
import { InvitationsService } from './invitations.service';
import { InvitationsController } from './invitations.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Household, HouseholdMember, Invitation])],
  providers: [HouseholdsService, InvitationsService],
  controllers: [HouseholdsController, InvitationsController],
  exports: [TypeOrmModule],
})
export class HouseholdsModule {}
