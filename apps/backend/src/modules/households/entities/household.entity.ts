import { Column, Entity, OneToMany } from 'typeorm';
import { AppBaseEntity } from '../../../common/entities/app-base.entity';
import { HouseholdMember } from './household-member.entity';

@Entity('households')
export class Household extends AppBaseEntity {
  @Column({ type: 'varchar', length: 100 })
  name!: string;

  @OneToMany(() => HouseholdMember, (m) => m.household)
  members!: HouseholdMember[];
}
