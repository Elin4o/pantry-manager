import { Check, Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { Unit } from '../../../common/enums/unit.enum';
import { StorageLocation } from '../enums/storage-location.enum';
import { ItemStatus } from '../enums/item-status.enum';
import { Category } from '../enums/category.enum';
import { decimalTransformer } from '../../../common/transformers/decimal.transformer';
import { AppBaseEntity } from '../../../common/entities/app-base.entity';
import { User } from '../../users/entities/user.entity';
import { Household } from '../../households/entities/household.entity';

@Entity('pantry_items')
@Index(['householdId', 'status', 'expirationDate'])
@Check('"quantity" >= 0')
export class PantryItem extends AppBaseEntity {
  @Column({ type: 'uuid' })
  householdId!: string;

  @ManyToOne(() => Household, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn()
  household!: Household;

  @Column({ type: 'varchar', length: 120 })
  name!: string;

  @Column({ type: 'enum', enum: Category, default: Category.OTHER })
  category!: Category;

  @Column({
    type: 'numeric',
    precision: 10,
    scale: 3,
    transformer: decimalTransformer,
  })
  quantity!: number;

  @Column({ type: 'enum', enum: Unit })
  unit!: Unit;

  @Column({
    type: 'numeric',
    precision: 10,
    scale: 3,
    nullable: true,
    transformer: decimalTransformer,
  })
  packageSize!: number | null;

  @Column({ type: 'enum', enum: Unit, nullable: true })
  packageUnit!: Unit | null;

  @Column({
    type: 'enum',
    enum: StorageLocation,
    default: StorageLocation.PANTRY,
  })
  location!: StorageLocation;

  @Column({ type: 'date', nullable: true })
  expirationDate!: string | null;

  @Column({ type: 'enum', enum: ItemStatus, default: ItemStatus.ACTIVE })
  status!: ItemStatus;

  @Column({ type: 'timestamptz', nullable: true })
  statusChangedAt!: Date | null;

  @Column({ type: 'uuid', nullable: true })
  createdById!: string | null;

  @ManyToOne(() => User, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn()
  createdBy!: User | null;
}
