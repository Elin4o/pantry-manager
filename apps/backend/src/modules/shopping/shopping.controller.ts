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
  UseGuards,
} from '@nestjs/common';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import type { AuthUser } from '../auth/guards/jwt-auth.guard';
import { HouseholdMemberGuard } from '../households/guards/household-member.guard';
import { CreateListItemDto } from './dto/create-list-item.dto';
import { CreateShoppingListDto } from './dto/create-shopping-list.dto';
import { UpdateListItemDto } from './dto/update-list-item.dto';
import { ShoppingService } from './shopping.service';
import { ApiBearerAuth } from '@nestjs/swagger';
import {
  ShoppingListDetailDto,
  ShoppingListItemResponseDto,
  ShoppingListResponseDto,
  TransferResultDto,
} from './dto/shopping-response.dto';

@Controller('households/:householdId/shopping-lists')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, HouseholdMemberGuard)
export class ShoppingController {
  constructor(private readonly shopping: ShoppingService) {}

  @Get()
  findLists(
    @Param('householdId') householdId: string,
  ): Promise<ShoppingListResponseDto[]> {
    return this.shopping.findLists(householdId);
  }

  @Post()
  createList(
    @Param('householdId') householdId: string,
    @Body() dto: CreateShoppingListDto,
  ): Promise<ShoppingListResponseDto> {
    return this.shopping.createList(householdId, dto);
  }

  @Get(':listId')
  findList(
    @Param('householdId') householdId: string,
    @Param('listId', ParseUUIDPipe) listId: string,
  ): Promise<ShoppingListDetailDto> {
    return this.shopping.findList(householdId, listId);
  }

  @Patch(':listId')
  renameList(
    @Param('householdId') householdId: string,
    @Param('listId', ParseUUIDPipe) listId: string,
    @Body() dto: CreateShoppingListDto,
  ): Promise<ShoppingListResponseDto> {
    return this.shopping.renameList(householdId, listId, dto);
  }

  @Delete(':listId')
  @HttpCode(204)
  removeList(
    @Param('householdId') householdId: string,
    @Param('listId', ParseUUIDPipe) listId: string,
  ) {
    return this.shopping.removeList(householdId, listId);
  }

  @Post(':listId/items')
  addItem(
    @Param('householdId') householdId: string,
    @Param('listId', ParseUUIDPipe) listId: string,
    @Body() dto: CreateListItemDto,
  ): Promise<ShoppingListItemResponseDto> {
    return this.shopping.addItem(householdId, listId, dto);
  }

  @Patch(':listId/items/:itemId')
  updateItem(
    @Param('householdId') householdId: string,
    @Param('listId', ParseUUIDPipe) listId: string,
    @Param('itemId', ParseUUIDPipe) itemId: string,
    @Body() dto: UpdateListItemDto,
  ): Promise<ShoppingListItemResponseDto> {
    return this.shopping.updateItem(householdId, listId, itemId, dto);
  }

  @Delete(':listId/items/:itemId')
  @HttpCode(204)
  removeItem(
    @Param('householdId') householdId: string,
    @Param('listId', ParseUUIDPipe) listId: string,
    @Param('itemId', ParseUUIDPipe) itemId: string,
  ) {
    return this.shopping.removeItem(householdId, listId, itemId);
  }

  @Post(':listId/transfer')
  @HttpCode(200)
  transfer(
    @Param('householdId') householdId: string,
    @Param('listId', ParseUUIDPipe) listId: string,
    @CurrentUser() user: AuthUser,
  ): Promise<TransferResultDto> {
    return this.shopping.transferCompleted(householdId, listId, user.id);
  }
}
