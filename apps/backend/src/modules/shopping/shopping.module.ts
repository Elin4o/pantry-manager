import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ShoppingList } from './entities/shopping-list.entity';
import { ShoppingListItem } from './entities/shopping-list-item.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ShoppingList, ShoppingListItem])],
})
export class ShoppingModule {}
