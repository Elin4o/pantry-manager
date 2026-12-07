import { Column, Entity, Index, JoinColumn, ManyToOne, Unique } from 'typeorm';
import { HouseholdRole } from '../enums/household-role.enum';
import { AppBaseEntity } from '../../../common/entities/app-base.entity';
import { User } from '../../users/entities/user.entity';
import { Household } from './household.entity';

@Entity('household_members')
@Unique(['userId', 'householdId'])
export class HouseholdMember extends AppBaseEntity {
  @Column({ type: 'uuid' })
  userId!: string;

  @Index()
  @Column({ type: 'uuid' })
  householdId!: string;

  @ManyToOne(() => User, (u) => u.memberships, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  user!: User;

  @ManyToOne(() => Household, (h) => h.members, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  household!: Household;

  @Column({ type: 'enum', enum: HouseholdRole, default: HouseholdRole.MEMBER })
  role!: HouseholdRole;
}
