import { DataSource } from 'typeorm';
import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { HouseholdMember } from './entities/household-member.entity';
import { Household } from './entities/household.entity';
import { CreateHouseholdDto } from './dto/create-household.dto';
import { HouseholdRole } from './enums/household-role.enum';
import { HouseholdSummaryDto } from './dto/household-summary.dto';
import { MemberResponseDto } from './dto/member.dto';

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
  async listMembers(householdId: string): Promise<MemberResponseDto[]> {
    const rows = await this.dataSource.manager.find(HouseholdMember, {
      where: { householdId },
      relations: { user: true },
      order: { createdAt: 'ASC' },
    });
    return rows.map((member) => ({
      id: member.id,
      userId: member.userId,
      displayName: member.user.displayName,
      role: member.role,
      joinedAt: member.createdAt,
    }));
  }

  async removeMember(householdId: string, memberId: string): Promise<void> {
    const member = await this.dataSource.manager.findOneBy(HouseholdMember, {
      id: memberId,
      householdId,
    });
    if (!member) throw new NotFoundException();
    if (member.role === HouseholdRole.OWNER)
      throw new ConflictException('The owner cannot be removed');
    await this.dataSource.manager.remove(member);
  }

  async leave(householdId: string, userId: string): Promise<void> {
    const member = await this.dataSource.manager.findOneBy(HouseholdMember, {
      householdId,
      userId,
    });
    if (!member) throw new NotFoundException();
    if (member.role === HouseholdRole.OWNER)
      throw new ConflictException('The owner cannot leave');
    await this.dataSource.manager.remove(member);
  }

  async remove(
    householdId: string,
    confirmName: string | undefined,
  ): Promise<void> {
    const household = await this.dataSource.manager.findOneByOrFail(Household, {
      id: householdId,
    });
    if (confirmName !== household.name)
      throw new BadRequestException('Confirmation name does not match');
    await this.dataSource.manager.delete(Household, { id: householdId });
  }
}
