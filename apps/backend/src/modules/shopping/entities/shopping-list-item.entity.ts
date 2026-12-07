import { Check, Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { Unit } from '../../../common/enums/unit.enum';
import { decimalTransformer } from '../../../common/transformers/decimal.transformer';
import { AppBaseEntity } from '../../../common/entities/app-base.entity';
import { ShoppingList } from './shopping-list.entity';

@Entity('shopping_list_items')
@Check('"quantity" > 0')
export class ShoppingListItem extends AppBaseEntity {
  @Index()
  @Column({ type: 'uuid' })
  shoppingListId!: string;

  @ManyToOne(() => ShoppingList, (l) => l.items, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  shoppingList!: ShoppingList;

  @Column({ type: 'varchar', length: 120 })
  name!: string;

  @Column({
    type: 'numeric',
    precision: 10,
    scale: 3,
    default: 1,
    transformer: decimalTransformer,
  })
  quantity!: number;

  @Column({ type: 'enum', enum: Unit, default: Unit.PIECE })
  unit!: Unit;

  @Column({ type: 'boolean', default: false })
  isCompleted!: boolean;
}
