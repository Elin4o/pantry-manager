import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import * as jwtAuthGuard from '../auth/guards/jwt-auth.guard';
import { HouseholdsService } from './households.service';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import type { AuthUser } from '../auth/guards/jwt-auth.guard';
import { CreateHouseholdDto } from './dto/create-household.dto';
import { HouseholdMemberGuard } from './guards/household-member.guard';
import { ApiBearerAuth } from '@nestjs/swagger';
import { HouseholdSummaryDto } from './dto/household-summary.dto';
import { HouseholdResponseDto } from './dto/household-response.dto';

@Controller('households')
@ApiBearerAuth()
@UseGuards(jwtAuthGuard.JwtAuthGuard)
export class HouseholdsController {
  constructor(private readonly householdsService: HouseholdsService) {}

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
}
