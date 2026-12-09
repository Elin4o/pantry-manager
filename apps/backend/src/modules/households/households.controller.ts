import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import * as jwtAuthGuard from '../auth/guards/jwt-auth.guard';
import { HouseholdsService } from './households.service';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import type { AuthUser } from '../auth/guards/jwt-auth.guard';
import { CreateHouseholdDto } from './dto/create-household.dto';
import { HouseholdMemberGuard } from './guards/household-member.guard';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('households')
@ApiBearerAuth()
@UseGuards(jwtAuthGuard.JwtAuthGuard)
export class HouseholdsController {
  constructor(private readonly householdsService: HouseholdsService) {}

  @Get()
  findMine(@CurrentUser() user: AuthUser) {
    return this.householdsService.findMine(user.id);
  }

  @Post()
  create(@CurrentUser() user: AuthUser, @Body() dto: CreateHouseholdDto) {
    return this.householdsService.create(user.id, dto);
  }

  @Get(':householdId')
  @UseGuards(HouseholdMemberGuard)
  findOne(@Param('householdId') householdId: string) {
    return this.householdsService.findOne(householdId);
  }
}
