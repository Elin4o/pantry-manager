import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import * as jwtAuthGuard from '../auth/guards/jwt-auth.guard';
import { HouseholdsService } from './households.service';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import type { AuthUser } from '../auth/guards/jwt-auth.guard';
import { CreateHouseholdDto } from './dto/create-household.dto';
import { HouseholdMemberGuard } from './guards/household-member.guard';
import { ApiBearerAuth } from '@nestjs/swagger';
import { HouseholdSummaryDto } from './dto/household-summary.dto';
import { HouseholdResponseDto } from './dto/household-response.dto';
import { HouseholdOwnerGuard } from './guards/household-owner.guard';
import {
  CreateInvitationDto,
  InvitationCreatedDto,
  InvitationSummaryDto,
} from './dto/invitation.dto';
import { MemberResponseDto } from './dto/member.dto';
import { InvitationsService } from './invitations.service';

@Controller('households')
@ApiBearerAuth()
@UseGuards(jwtAuthGuard.JwtAuthGuard)
export class HouseholdsController {
  constructor(
    private readonly householdsService: HouseholdsService,
    private readonly invitations: InvitationsService,
  ) {}

  @Get()
  findMine(@CurrentUser() user: AuthUser): Promise<HouseholdSummaryDto[]> {
    return this.householdsService.findMine(user.id);
  }

  @Post()
  create(
    @CurrentUser() user: AuthUser,
    @Body() dto: CreateHouseholdDto,
  ): Promise<HouseholdResponseDto> {
    return this.householdsService.create(user.id, dto);
  }

  @Get(':householdId')
  @UseGuards(HouseholdMemberGuard)
  findOne(
    @Param('householdId') householdId: string,
  ): Promise<HouseholdResponseDto> {
    return this.householdsService.findOne(householdId);
  }

  @Patch(':householdId')
  @UseGuards(HouseholdOwnerGuard)
  rename(
    @Param('householdId') householdId: string,
    @Body() dto: CreateHouseholdDto,
  ): Promise<HouseholdResponseDto> {
    return this.householdsService.rename(householdId, dto.name);
  }

  @Get(':householdId/members')
  @UseGuards(HouseholdMemberGuard)
  listMembers(
    @Param('householdId') householdId: string,
  ): Promise<MemberResponseDto[]> {
    return this.householdsService.listMembers(householdId);
  }

  @Delete(':householdId/members/:memberId')
  @HttpCode(204)
  @UseGuards(HouseholdOwnerGuard)
  removeMember(
    @Param('householdId') householdId: string,
    @Param('memberId', ParseUUIDPipe) memberId: string,
  ): Promise<void> {
    return this.householdsService.removeMember(householdId, memberId);
  }

  @Post(':householdId/leave')
  @HttpCode(204)
  @UseGuards(HouseholdMemberGuard)
  leave(
    @Param('householdId') householdId: string,
    @CurrentUser() user: AuthUser,
  ): Promise<void> {
    return this.householdsService.leave(householdId, user.id);
  }

  @Delete(':householdId')
  @HttpCode(204)
  @UseGuards(HouseholdOwnerGuard)
  remove(
    @Param('householdId') householdId: string,
    @Query('confirmName') confirmName?: string,
  ): Promise<void> {
    return this.householdsService.remove(householdId, confirmName);
  }

  @Post(':householdId/invitations')
  @UseGuards(HouseholdOwnerGuard)
  createInvitation(
    @Param('householdId') householdId: string,
    @CurrentUser() user: AuthUser,
    @Body() dto: CreateInvitationDto,
  ): Promise<InvitationCreatedDto> {
    return this.invitations.create(householdId, user.id, dto);
  }

  @Get(':householdId/invitations')
  @UseGuards(HouseholdOwnerGuard)
  listInvitations(
    @Param('householdId') householdId: string,
  ): Promise<InvitationSummaryDto[]> {
    return this.invitations.listActive(householdId);
  }

  @Delete(':householdId/invitations/:invitationId')
  @HttpCode(204)
  @UseGuards(HouseholdOwnerGuard)
  revokeInvitation(
    @Param('householdId') householdId: string,
    @Param('invitationId', ParseUUIDPipe) invitationId: string,
  ): Promise<void> {
    return this.invitations.revoke(householdId, invitationId);
  }
}
