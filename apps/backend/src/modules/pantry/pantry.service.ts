import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePantryItemDto } from './dto/create-pantry-item.dto';
import { PantryQueryDto } from './dto/pantry-query.dto';
import { UpdatePantryItemDto } from './dto/update-pantry-item.dto';
import { PantryItem } from './entities/pantry-item.entity';
import { ItemStatus } from './enums/item-status.enum';

@Injectable()
export class PantryService {
  constructor(
    @InjectRepository(PantryItem)
    private readonly items: Repository<PantryItem>,
  ) {}

  async findAll(
    scope: { householdId: string } | { userId: string },
    query: PantryQueryDto,
  ) {
    const { category, location, search, expiringInDays } = query;
    const status = query.status ?? ItemStatus.ACTIVE;
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;

    const qb = this.items
      .createQueryBuilder('item')
      .where('item.status = :status', { status });

    if ('householdId' in scope) {
      qb.andWhere('item.householdId = :householdId', scope);
    } else {
      qb.andWhere(
        'item.householdId IN (SELECT m."householdId" FROM household_members m WHERE m."userId" = :userId)',
        scope,
      );
    }
    if (category) qb.andWhere('item.category = :category', { category });
    if (location) qb.andWhere('item.location = :location', { location });
    if (search) {
      qb.andWhere('item.name ILIKE :search', {
        search: `%${search.replace(/[\\%_]/g, '\\$&')}%`,
      });
    }
    if (expiringInDays !== undefined) {
      // включва и вече изтеклите
      qb.andWhere('item.expirationDate <= CURRENT_DATE + CAST(:days AS int)', {
        days: expiringInDays,
      });
    }

    if (status === ItemStatus.ACTIVE) {
      qb.orderBy('item.expirationDate', 'ASC', 'NULLS LAST');
    } else {
      qb.orderBy('item.statusChangedAt', 'DESC', 'NULLS LAST');
    }

    const [data, total] = await qb
      .addOrderBy('item.id', 'ASC')
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return { data, total, page, limit };
  }

  async findOne(householdId: string, id: string) {
    const item = await this.items.findOneBy({ id, householdId });
    if (!item) throw new NotFoundException();
    return item;
  }

  create(householdId: string, userId: string, dto: CreatePantryItemDto) {
    const item = this.items.create({
      ...dto,
      householdId,
      createdById: userId,
    });
    this.checkPackage(item);
    return this.items.save(item);
  }

  async update(householdId: string, id: string, dto: UpdatePantryItemDto) {
    const item = await this.findOne(householdId, id);
    // непратените полета не трябва да презаписват старите
    Object.assign(
      item,
      Object.fromEntries(
        Object.entries(dto).filter(([, v]) => v !== undefined),
      ),
    );
    this.checkPackage(item);
    return this.items.save(item);
  }

  async changeStatus(householdId: string, id: string, status: ItemStatus) {
    const item = await this.findOne(householdId, id);
    if (item.status === status) return item;
    item.status = status;
    item.statusChangedAt = new Date();
    return this.items.save(item);
  }

  async remove(householdId: string, id: string): Promise<void> {
    const item = await this.findOne(householdId, id);
    await this.items.remove(item);
  }

  private checkPackage(item: PantryItem) {
    if ((item.packageSize == null) !== (item.packageUnit == null)) {
      throw new BadRequestException(
        'packageSize и packageUnit should be passed together',
      );
    }
  }
}
