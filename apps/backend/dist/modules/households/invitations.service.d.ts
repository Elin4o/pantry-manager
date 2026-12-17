import { DataSource, Repository } from 'typeorm';
import { AcceptResultDto, CreateInvitationDto, InvitationCreatedDto, InvitationPreviewDto, InvitationSummaryDto } from './dto/invitation.dto';
import { Invitation } from './entities/invitation.entity';
export declare class InvitationsService {
    private readonly invitations;
    private readonly dataSource;
    constructor(invitations: Repository<Invitation>, dataSource: DataSource);
    create(householdId: string, userId: string, dto: CreateInvitationDto): Promise<InvitationCreatedDto>;
    listActive(householdId: string): Promise<InvitationSummaryDto[]>;
    revoke(householdId: string, invitationId: string): Promise<void>;
    preview(token: string): Promise<InvitationPreviewDto>;
    accept(token: string, userId: string): Promise<AcceptResultDto>;
    private activeQuery;
    private findValid;
}
