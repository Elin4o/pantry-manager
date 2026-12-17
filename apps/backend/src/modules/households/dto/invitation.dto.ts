import { IsInt, IsOptional, Max, Min } from 'class-validator';
import { INVITE_MAX_USES_LIMIT } from '../households.constants';

export class CreateInvitationDto {
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(INVITE_MAX_USES_LIMIT)
  maxUses?: number;
}

export class InvitationCreatedDto {
  id!: string;
  token!: string;
  maxUses!: number;
  expiresAt!: Date;
}

export class InvitationSummaryDto {
  id!: string;
  createdAt!: Date;
  expiresAt!: Date;
  maxUses!: number;
  usedCount!: number;
}

export class InvitationPreviewDto {
  householdName!: string;
}

export class AcceptResultDto {
  householdId!: string;
  alreadyMember!: boolean;
}
