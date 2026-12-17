export declare class CreateInvitationDto {
    maxUses?: number;
}
export declare class InvitationCreatedDto {
    id: string;
    token: string;
    maxUses: number;
    expiresAt: Date;
}
export declare class InvitationSummaryDto {
    id: string;
    createdAt: Date;
    expiresAt: Date;
    maxUses: number;
    usedCount: number;
}
export declare class InvitationPreviewDto {
    householdName: string;
}
export declare class AcceptResultDto {
    householdId: string;
    alreadyMember: boolean;
}
