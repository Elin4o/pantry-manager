import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { isUUID } from 'class-validator';
import { Repository } from 'typeorm';
import type { AuthRequest } from '../../auth/guards/jwt-auth.guard';
import { HouseholdMember } from '../entities/household-member.entity';
import { HouseholdRole } from '../enums/household-role.enum';

@Injectable()
export class HouseholdOwnerGuard implements CanActivate {
  constructor(
    @InjectRepository(HouseholdMember)
    private readonly members: Repository<HouseholdMember>,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthRequest>();
    const userId = request.user?.id;
    const { householdId } = request.params;

    const membership =
      userId && typeof householdId === 'string' && isUUID(householdId)
        ? await this.members.findOneBy({ userId, householdId })
        : null;

    if (!membership) throw new NotFoundException();
    if (membership.role !== HouseholdRole.OWNER) throw new ForbiddenException();
    return true;
  }
}
