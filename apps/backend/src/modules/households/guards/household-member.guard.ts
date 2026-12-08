import {
  CanActivate,
  ExecutionContext,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { isUUID } from 'class-validator';
import { Repository } from 'typeorm';
import type { AuthRequest } from '../../auth/guards/jwt-auth.guard';
import { HouseholdMember } from '../entities/household-member.entity';

@Injectable()
export class HouseholdMemberGuard implements CanActivate {
  constructor(
    @InjectRepository(HouseholdMember)
    private readonly members: Repository<HouseholdMember>,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthRequest>();
    const userId = request.user?.id;
    const { householdId } = request.params;

    const isMember =
      !!userId &&
      typeof householdId === 'string' &&
      isUUID(householdId) &&
      (await this.members.existsBy({ userId, householdId }));

    if (!isMember) throw new NotFoundException();
    return true;
  }
}
