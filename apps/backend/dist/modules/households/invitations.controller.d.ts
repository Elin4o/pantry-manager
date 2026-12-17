import type { AuthUser } from '../auth/guards/jwt-auth.guard';
import { AcceptResultDto, InvitationPreviewDto } from './dto/invitation.dto';
import { InvitationsService } from './invitations.service';
export declare class InvitationsController {
    private readonly invitations;
    constructor(invitations: InvitationsService);
    preview(token: string): Promise<InvitationPreviewDto>;
    accept(token: string, user: AuthUser): Promise<AcceptResultDto>;
}
