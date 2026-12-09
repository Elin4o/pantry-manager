import { Injectable, NotFoundException } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { PantryItem } from '../pantry/entities/pantry-item.entity';
import { CreateListItemDto } from './dto/create-list-item.dto';
import { CreateShoppingListDto } from './dto/create-shopping-list.dto';
import { UpdateListItemDto } from './dto/update-list-item.dto';
import { ShoppingListItem } from './entities/shopping-list-item.entity';
import { ShoppingList } from './entities/shopping-list.entity';

@Injectable()
export class ShoppingService {
  constructor(private readonly dataSource: DataSource) {}

  private get manager() {
    return this.dataSource.manager;
  }

  findLists(householdId: string) {
    return this.manager.find(ShoppingList, {
      where: { householdId },
      order: { createdAt: 'DESC' },
    });
  }

  async findList(householdId: string, listId: string) {
    const list = await this.manager.findOne(ShoppingList, {
      where: { id: listId, householdId },
      relations: { items: true },
      order: { items: { isCompleted: 'ASC', createdAt: 'ASC' } },
    });
    if (!list) throw new NotFoundException();
    return list;
  }

  createList(householdId: string, dto: CreateShoppingListDto) {
    return this.manager.save(
      this.manager.create(ShoppingList, { householdId, name: dto.name }),
    );
  }

  async renameList(
    householdId: string,
    listId: string,
    dto: CreateShoppingListDto,
  ) {
    const list = await this.getList(householdId, listId);
    list.name = dto.name;
    return this.manager.save(list);
  }

  async removeList(householdId: string, listId: string): Promise<void> {
    const list = await this.getList(householdId, listId);
    await this.manager.remove(list);
  }

  async addItem(householdId: string, listId: string, dto: CreateListItemDto) {
    await this.getList(householdId, listId);
    return this.manager.save(
      this.manager.create(ShoppingListItem, { ...dto, shoppingListId: listId }),
    );
  }

  async updateItem(
    householdId: string,
    listId: string,
    itemId: string,
    dto: UpdateListItemDto,
  ) {
    const item = await this.getItem(householdId, listId, itemId);
    Object.assign(
      item,
      Object.fromEntries(
        Object.entries(dto).filter(([, v]) => v !== undefined),
      ),
    );
    return this.manager.save(item);
  }

  async removeItem(
    householdId: string,
    listId: string,
    itemId: string,
  ): Promise<void> {
    const item = await this.getItem(householdId, listId, itemId);
    await this.manager.remove(item);
  }

  // Купените (отметнатите) продукти минават в килера, в една транзакция
  async transferCompleted(householdId: string, listId: string, userId: string) {
    await this.getList(householdId, listId);

    return this.dataSource.transaction(async (manager) => {
      const done = await manager.find(ShoppingListItem, {
        where: { shoppingListId: listId, isCompleted: true },
        lock: { mode: 'pessimistic_write' }, // две едновременни заявки няма да дублират
      });
      if (done.length === 0) return { transferred: 0 };

      await manager.save(
        done.map((i) =>
          manager.create(PantryItem, {
            householdId,
            name: i.name,
            quantity: i.quantity,
            unit: i.unit,
            createdById: userId,
          }),
        ),
      );
      await manager.remove(done);
      return { transferred: done.length };
    });
  }

  private async getList(householdId: string, listId: string) {
    const list = await this.manager.findOneBy(ShoppingList, {
      id: listId,
      householdId,
    });
    if (!list) throw new NotFoundException();
    return list;
  }

  private async getItem(householdId: string, listId: string, itemId: string) {
    await this.getList(householdId, listId);
    const item = await this.manager.findOneBy(ShoppingListItem, {
      id: itemId,
      shoppingListId: listId,
    });
    if (!item) throw new NotFoundException();
    return item;
  }
}
