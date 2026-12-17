import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, IsNull, QueryFailedError, Repository } from 'typeorm';
import {
  AcceptResultDto,
  CreateInvitationDto,
  InvitationCreatedDto,
  InvitationPreviewDto,
  InvitationSummaryDto,
} from './dto/invitation.dto';
import { HouseholdMember } from './entities/household-member.entity';
import { Household } from './entities/household.entity';
import { Invitation } from './entities/invitation.entity';
import { HouseholdRole } from './enums/household-role.enum';
import {
  INVITE_DEFAULT_MAX_USES,
  INVITE_TTL_DAYS,
  MAX_ACTIVE_INVITATIONS,
  MAX_HOUSEHOLD_MEMBERS,
} from './households.constants';
import { generateToken, hashToken, TOKEN_FORMAT } from './invitation-token';

@Injectable()
export class InvitationsService {
  constructor(
    @InjectRepository(Invitation)
    private readonly invitations: Repository<Invitation>,
    private readonly dataSource: DataSource,
  ) {}

  async create(
    householdId: string,
    userId: string,
    dto: CreateInvitationDto,
  ): Promise<InvitationCreatedDto> {
    const active = await this.activeQuery(householdId).getCount();
    if (active >= MAX_ACTIVE_INVITATIONS)
      throw new ConflictException('Too many active invitations');

    const token = generateToken();
    const invitation = await this.invitations.save(
      this.invitations.create({
        householdId,
        createdById: userId,
        tokenHash: hashToken(token),
        maxUses: dto.maxUses ?? INVITE_DEFAULT_MAX_USES,
        expiresAt: new Date(Date.now() + INVITE_TTL_DAYS * 24 * 60 * 60 * 1000),
      }),
    );
    return {
      id: invitation.id,
      token,
      maxUses: invitation.maxUses,
      expiresAt: invitation.expiresAt,
    };
  }

  async listActive(householdId: string): Promise<InvitationSummaryDto[]> {
    const rows = await this.activeQuery(householdId)
      .orderBy('invitation.createdAt', 'DESC')
      .getMany();
    return rows.map(({ id, createdAt, expiresAt, maxUses, usedCount }) => ({
      id,
      createdAt,
      expiresAt,
      maxUses,
      usedCount,
    }));
  }

  async revoke(householdId: string, invitationId: string): Promise<void> {
    const result = await this.invitations.update(
      { id: invitationId, householdId, revokedAt: IsNull() },
      { revokedAt: new Date() },
    );
    if (!result.affected) throw new NotFoundException();
  }

  async preview(token: string): Promise<InvitationPreviewDto> {
    const invitation = await this.findValid(token);
    return { householdName: invitation.household.name };
  }

  async accept(token: string, userId: string): Promise<AcceptResultDto> {
    const { id: invitationId, householdId } = await this.findValid(token);

    try {
      return await this.dataSource.transaction(async (manager) => {
        await manager.findOneOrFail(Household, {
          where: { id: householdId },
          lock: { mode: 'pessimistic_write' },
        });

        if (await manager.existsBy(HouseholdMember, { userId, householdId })) {
          return { householdId, alreadyMember: true };
        }
        if (
          (await manager.countBy(HouseholdMember, { householdId })) >=
          MAX_HOUSEHOLD_MEMBERS
        ) {
          throw new ConflictException('Household is full');
        }

        const consumed = await manager
          .createQueryBuilder()
          .update(Invitation)
          .set({ usedCount: () => '"usedCount" + 1' })
          .where(
            'id = :id AND "revokedAt" IS NULL AND "expiresAt" > now() AND "usedCount" < "maxUses"',
            { id: invitationId },
          )
          .execute();
        if (!consumed.affected) throw new NotFoundException();

        await manager.insert(HouseholdMember, {
          userId,
          householdId,
          role: HouseholdRole.MEMBER,
        });
        return { householdId, alreadyMember: false };
      });
    } catch (error) {
      if (
        error instanceof QueryFailedError &&
        (error.driverError as { code?: string }).code === '23505'
      ) {
        return { householdId, alreadyMember: true };
      }
      throw error;
    }
  }

  private activeQuery(householdId: string) {
    return this.invitations
      .createQueryBuilder('invitation')
      .where('invitation.householdId = :householdId', { householdId })
      .andWhere('invitation.revokedAt IS NULL')
      .andWhere('invitation.expiresAt > now()')
      .andWhere('invitation.usedCount < invitation.maxUses');
  }

  private async findValid(token: string): Promise<Invitation> {
    if (!TOKEN_FORMAT.test(token)) throw new NotFoundException();
    const invitation = await this.invitations
      .createQueryBuilder('invitation')
      .innerJoinAndSelect('invitation.household', 'household')
      .where('invitation.tokenHash = :hash', { hash: hashToken(token) })
      .andWhere('invitation.revokedAt IS NULL')
      .andWhere('invitation.expiresAt > now()')
      .andWhere('invitation.usedCount < invitation.maxUses')
      .getOne();
    if (!invitation) throw new NotFoundException();
    return invitation;
  }
}
