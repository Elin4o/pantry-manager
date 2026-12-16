import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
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

  @Patch(':householdId')
  @UseGuards(HouseholdOwnerGuard)
  rename(
    @Param('householdId') householdId: string,
    @Body() dto: CreateHouseholdDto,
  ): Promise<HouseholdResponseDto> {
    return this.householdsService.rename(householdId, dto.name);
  }

  @Delete(':householdId')
  @UseGuards(HouseholdOwnerGuard)
  @HttpCode(204)
  delete(
    @Param('householdId') householdId: string,
    @Body() dto: CreateHouseholdDto,
  ) {
    return this.householdsService.delete(householdId, dto.name);
  }
}
