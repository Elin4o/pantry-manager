"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvitationsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const household_member_entity_1 = require("./entities/household-member.entity");
const household_entity_1 = require("./entities/household.entity");
const invitation_entity_1 = require("./entities/invitation.entity");
const household_role_enum_1 = require("./enums/household-role.enum");
const households_constants_1 = require("./households.constants");
const invitation_token_1 = require("./invitation-token");
let InvitationsService = class InvitationsService {
    invitations;
    dataSource;
    constructor(invitations, dataSource) {
        this.invitations = invitations;
        this.dataSource = dataSource;
    }
    async create(householdId, userId, dto) {
        const active = await this.activeQuery(householdId).getCount();
        if (active >= households_constants_1.MAX_ACTIVE_INVITATIONS)
            throw new common_1.ConflictException('Too many active invitations');
        const token = (0, invitation_token_1.generateToken)();
        const invitation = await this.invitations.save(this.invitations.create({
            householdId,
            createdById: userId,
            tokenHash: (0, invitation_token_1.hashToken)(token),
            maxUses: dto.maxUses ?? households_constants_1.INVITE_DEFAULT_MAX_USES,
            expiresAt: new Date(Date.now() + households_constants_1.INVITE_TTL_DAYS * 24 * 60 * 60 * 1000),
        }));
        return {
            id: invitation.id,
            token,
            maxUses: invitation.maxUses,
            expiresAt: invitation.expiresAt,
        };
    }
    async listActive(householdId) {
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
    async revoke(householdId, invitationId) {
        const result = await this.invitations.update({ id: invitationId, householdId, revokedAt: (0, typeorm_2.IsNull)() }, { revokedAt: new Date() });
        if (!result.affected)
            throw new common_1.NotFoundException();
    }
    async preview(token) {
        const invitation = await this.findValid(token);
        return { householdName: invitation.household.name };
    }
    async accept(token, userId) {
        const { id: invitationId, householdId } = await this.findValid(token);
        try {
            return await this.dataSource.transaction(async (manager) => {
                await manager.findOneOrFail(household_entity_1.Household, {
                    where: { id: householdId },
                    lock: { mode: 'pessimistic_write' },
                });
                if (await manager.existsBy(household_member_entity_1.HouseholdMember, { userId, householdId })) {
                    return { householdId, alreadyMember: true };
                }
                if ((await manager.countBy(household_member_entity_1.HouseholdMember, { householdId })) >=
                    households_constants_1.MAX_HOUSEHOLD_MEMBERS) {
                    throw new common_1.ConflictException('Household is full');
                }
                const consumed = await manager
                    .createQueryBuilder()
                    .update(invitation_entity_1.Invitation)
                    .set({ usedCount: () => '"usedCount" + 1' })
                    .where('id = :id AND "revokedAt" IS NULL AND "expiresAt" > now() AND "usedCount" < "maxUses"', { id: invitationId })
                    .execute();
                if (!consumed.affected)
                    throw new common_1.NotFoundException();
                await manager.insert(household_member_entity_1.HouseholdMember, {
                    userId,
                    householdId,
                    role: household_role_enum_1.HouseholdRole.MEMBER,
                });
                return { householdId, alreadyMember: false };
            });
        }
        catch (error) {
            if (error instanceof typeorm_2.QueryFailedError &&
                error.driverError.code === '23505') {
                return { householdId, alreadyMember: true };
            }
            throw error;
        }
    }
    activeQuery(householdId) {
        return this.invitations
            .createQueryBuilder('invitation')
            .where('invitation.householdId = :householdId', { householdId })
            .andWhere('invitation.revokedAt IS NULL')
            .andWhere('invitation.expiresAt > now()')
            .andWhere('invitation.usedCount < invitation.maxUses');
    }
    async findValid(token) {
        if (!invitation_token_1.TOKEN_FORMAT.test(token))
            throw new common_1.NotFoundException();
        const invitation = await this.invitations
            .createQueryBuilder('invitation')
            .innerJoinAndSelect('invitation.household', 'household')
            .where('invitation.tokenHash = :hash', { hash: (0, invitation_token_1.hashToken)(token) })
            .andWhere('invitation.revokedAt IS NULL')
            .andWhere('invitation.expiresAt > now()')
            .andWhere('invitation.usedCount < invitation.maxUses')
            .getOne();
        if (!invitation)
            throw new common_1.NotFoundException();
        return invitation;
    }
};
exports.InvitationsService = InvitationsService;
exports.InvitationsService = InvitationsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(invitation_entity_1.Invitation)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.DataSource])
], InvitationsService);
//# sourceMappingURL=invitations.service.js.map