import { DataSource } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { HouseholdMember } from './entities/household-member.entity';
import { Household } from './entities/household.entity';
import { CreateHouseholdDto } from './dto/create-household.dto';
import { HouseholdRole } from './enums/household-role.enum';
import { HouseholdSummaryDto } from './dto/household-summary.dto';

@Injectable()
export class HouseholdsService {
  constructor(private readonly dataSource: DataSource) {}

  async findMine(userId: string): Promise<HouseholdSummaryDto[]> {
    const memberships = await this.dataSource.manager.find(HouseholdMember, {
      where: { userId },
      relations: { household: true },
      order: { createdAt: 'ASC' },
    });
    return memberships.map(({ household, role }) => ({
      id: household.id,
      name: household.name,
      role,
    }));
  }

  findOne(id: string) {
    return this.dataSource.manager.findOneByOrFail(Household, { id });
  }

  create(userId: string, dto: CreateHouseholdDto) {
    return this.dataSource.transaction(async (manager) => {
      const household = await manager.save(
        manager.create(Household, { name: dto.name }),
      );
      await manager.save(
        manager.create(HouseholdMember, {
          userId,
          householdId: household.id,
          role: HouseholdRole.OWNER,
        }),
      );
      return household;
    });
  }

  async rename(id: string, name: string): Promise<Household> {
    const household = await this.dataSource.manager.findOneByOrFail(Household, {
      id,
    });
    household.name = name;
    return this.dataSource.manager.save(household);
  }

  async delete(id: string, name: string): Promise<void> {
    const household = await this.dataSource.manager.findOneByOrFail(Household, {
      id,
      name,
    });
    await this.dataSource.manager.remove(household);
  }
}
