import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { AppBaseEntity } from '../../../common/entities/app-base.entity';
import { Household } from '../../households/entities/household.entity';
import { ShoppingListItem } from './shopping-list-item.entity';

@Entity('shopping_lists')
export class ShoppingList extends AppBaseEntity {
  @Index()
  @Column({ type: 'uuid' })
  householdId!: string;

  @ManyToOne(() => Household, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn()
  household!: Household;

  @Column({ type: 'varchar', length: 100 })
  name!: string;

  @OneToMany(() => ShoppingListItem, (i) => i.shoppingList)
  items!: ShoppingListItem[];
}
