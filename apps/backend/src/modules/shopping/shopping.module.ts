import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ShoppingList } from './entities/shopping-list.entity';
import { ShoppingListItem } from './entities/shopping-list-item.entity';
import { ShoppingService } from './shopping.service';
import { ShoppingController } from './shopping.controller';
import { HouseholdsModule } from '../households/households.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([ShoppingList, ShoppingListItem]),
    HouseholdsModule,
  ],
  providers: [ShoppingService],
  controllers: [ShoppingController],
})
export class ShoppingModule {}
