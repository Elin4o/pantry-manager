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
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import type { AuthUser } from '../auth/guards/jwt-auth.guard';
import { HouseholdMemberGuard } from '../households/guards/household-member.guard';
import { ChangeStatusDto } from './dto/change-status.dto';
import { CreatePantryItemDto } from './dto/create-pantry-item.dto';
import { PantryQueryDto } from './dto/pantry-query.dto';
import { UpdatePantryItemDto } from './dto/update-pantry-item.dto';
import { PantryService } from './pantry.service';
import { ApiBearerAuth } from '@nestjs/swagger';
import {
  PantryItemResponseDto,
  PantryListResponseDto,
} from './dto/pantry-response.dto';

@Controller('households/:householdId/pantry-items')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, HouseholdMemberGuard)
export class PantryController {
  constructor(private readonly pantry: PantryService) {}

  @Get()
  findAll(
    @Param('householdId') householdId: string,
    @Query() query: PantryQueryDto,
  ): Promise<PantryListResponseDto> {
    return this.pantry.findAll({ householdId }, query);
  }

  @Post()
  create(
    @Param('householdId') householdId: string,
    @CurrentUser() user: AuthUser,
    @Body() dto: CreatePantryItemDto,
  ): Promise<PantryItemResponseDto> {
    return this.pantry.create(householdId, user.id, dto);
  }

  @Get(':id')
  findOne(
    @Param('householdId') householdId: string,
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<PantryItemResponseDto> {
    return this.pantry.findOne(householdId, id);
  }

  @Patch(':id')
  update(
    @Param('householdId') householdId: string,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdatePantryItemDto,
  ): Promise<PantryItemResponseDto> {
    return this.pantry.update(householdId, id, dto);
  }

  @Patch(':id/status')
  changeStatus(
    @Param('householdId') householdId: string,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: ChangeStatusDto,
  ): Promise<PantryItemResponseDto> {
    return this.pantry.changeStatus(householdId, id, dto.status);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(
    @Param('householdId') householdId: string,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.pantry.remove(householdId, id);
  }
}

@Controller('pantry-items')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
export class MyPantryController {
  constructor(private readonly pantry: PantryService) {}

  @Get()
  findAll(
    @CurrentUser() user: AuthUser,
    @Query() query: PantryQueryDto,
  ): Promise<PantryListResponseDto> {
    return this.pantry.findAll({ userId: user.id }, query);
  }
}
