import { HouseholdsService } from './households.service';
import type { AuthUser } from '../auth/guards/jwt-auth.guard';
import { CreateHouseholdDto } from './dto/create-household.dto';
import { HouseholdSummaryDto } from './dto/household-summary.dto';
import { HouseholdResponseDto } from './dto/household-response.dto';
import { CreateInvitationDto, InvitationCreatedDto, InvitationSummaryDto } from './dto/invitation.dto';
import { MemberResponseDto } from './dto/member.dto';
import { InvitationsService } from './invitations.service';
export declare class HouseholdsController {
    private readonly householdsService;
    private readonly invitations;
    constructor(householdsService: HouseholdsService, invitations: InvitationsService);
    findMine(user: AuthUser): Promise<HouseholdSummaryDto[]>;
    create(user: AuthUser, dto: CreateHouseholdDto): Promise<HouseholdResponseDto>;
    findOne(householdId: string): Promise<HouseholdResponseDto>;
    rename(householdId: string, dto: CreateHouseholdDto): Promise<HouseholdResponseDto>;
    delete(householdId: string, dto: CreateHouseholdDto): Promise<void>;
    listMembers(householdId: string): Promise<MemberResponseDto[]>;
    removeMember(householdId: string, memberId: string): Promise<void>;
    leave(householdId: string, user: AuthUser): Promise<void>;
    remove(householdId: string, confirmName?: string): Promise<void>;
    createInvitation(householdId: string, user: AuthUser, dto: CreateInvitationDto): Promise<InvitationCreatedDto>;
    listInvitations(householdId: string): Promise<InvitationSummaryDto[]>;
    revokeInvitation(householdId: string, invitationId: string): Promise<void>;
}
