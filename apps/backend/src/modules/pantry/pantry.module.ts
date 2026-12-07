import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PantryItem } from './entities/pantry-item.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PantryItem])],
})
export class PantryModule {}
