import { DataSource, QueryFailedError } from 'typeorm';
import { ConflictException, Injectable } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import * as argon2 from 'argon2';
import { User } from '../users/entities/user.entity';
import { Household } from '../households/entities/household.entity';
import { HouseholdMember } from '../households/entities/household-member.entity';
import { HouseholdRole } from '../households/enums/household-role.enum';

@Injectable()
export class AuthService {
  constructor(private readonly dataSource: DataSource) {}

  async register(dto: RegisterDto) {
    const passwordHash = await argon2.hash(dto.password);

    try {
      return await this.dataSource.transaction(async (manager) => {
        const user = await manager.save(
          manager.create(User, {
            email: dto.email.toLowerCase(),
            displayName: dto.displayName,
            passwordHash,
          }),
        );
        const household = await manager.save(
          manager.create(Household, { name: 'My home' }),
        );
        await manager.save(
          manager.create(HouseholdMember, {
            userId: user.id,
            householdId: household.id,
            role: HouseholdRole.OWNER,
          }),
        );

        return {
          id: user.id,
          email: user.email,
          displayName: user.displayName,
        };
      });
    } catch (error) {
      if (
        error instanceof QueryFailedError &&
        (error.driverError as { code?: string }).code === '23505'
      ) {
        throw new ConflictException('The email is already in use.');
      }

      throw error;
    }
  }
}
