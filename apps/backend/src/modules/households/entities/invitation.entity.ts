import { Check, Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { AppBaseEntity } from '../../../common/entities/app-base.entity';
import { User } from '../../users/entities/user.entity';
import { INVITE_DEFAULT_MAX_USES } from '../households.constants';
import { Household } from './household.entity';

@Entity('invitations')
@Check('"maxUses" >= 1')
@Check('"usedCount" >= 0 AND "usedCount" <= "maxUses"')
export class Invitation extends AppBaseEntity {
  @Index()
  @Column({ type: 'uuid' })
  householdId!: string;

  @ManyToOne(() => Household, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn()
  household!: Household;

  @Column({ type: 'uuid', nullable: true })
  createdById!: string | null;

  @ManyToOne(() => User, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn()
  createdBy!: User | null;

  @Index({ unique: true })
  @Column({ type: 'varchar', select: false })
  tokenHash!: string;

  @Column({ type: 'int', default: INVITE_DEFAULT_MAX_USES })
  maxUses!: number;

  @Column({ type: 'int', default: 0 })
  usedCount!: number;

  @Column({ type: 'timestamptz' })
  expiresAt!: Date;

  @Column({ type: 'timestamptz', nullable: true })
  revokedAt!: Date | null;
}
