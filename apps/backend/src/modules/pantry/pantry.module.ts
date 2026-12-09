import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PantryItem } from './entities/pantry-item.entity';
import { PantryService } from './pantry.service';
import { MyPantryController, PantryController } from './pantry.controller';
import { HouseholdsModule } from '../households/households.module';

@Module({
  imports: [TypeOrmModule.forFeature([PantryItem]), HouseholdsModule],
  providers: [PantryService],
  controllers: [PantryController, MyPantryController],
})
export class PantryModule {}
