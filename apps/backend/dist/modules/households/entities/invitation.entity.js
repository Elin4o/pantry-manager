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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Invitation = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const app_base_entity_1 = require("../../../common/entities/app-base.entity");
const user_entity_1 = require("../../users/entities/user.entity");
const households_constants_1 = require("../households.constants");
const household_entity_1 = require("./household.entity");
let Invitation = class Invitation extends app_base_entity_1.AppBaseEntity {
    householdId;
    household;
    createdById;
    createdBy;
    tokenHash;
    maxUses;
    usedCount;
    expiresAt;
    revokedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { householdId: { required: true, type: () => String }, household: { required: true, type: () => require("./household.entity").Household }, createdById: { required: true, type: () => String, nullable: true }, createdBy: { required: true, type: () => require("../../users/entities/user.entity").User, nullable: true }, tokenHash: { required: true, type: () => String }, maxUses: { required: true, type: () => Number }, usedCount: { required: true, type: () => Number }, expiresAt: { required: true, type: () => Date }, revokedAt: { required: true, type: () => Date, nullable: true } };
    }
};
exports.Invitation = Invitation;
__decorate([
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], Invitation.prototype, "householdId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => household_entity_1.Household, { nullable: false, onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)(),
    __metadata("design:type", household_entity_1.Household)
], Invitation.prototype, "household", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Invitation.prototype, "createdById", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, { nullable: true, onDelete: 'SET NULL' }),
    (0, typeorm_1.JoinColumn)(),
    __metadata("design:type", Object)
], Invitation.prototype, "createdBy", void 0);
__decorate([
    (0, typeorm_1.Index)({ unique: true }),
    (0, typeorm_1.Column)({ type: 'varchar', select: false }),
    __metadata("design:type", String)
], Invitation.prototype, "tokenHash", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: households_constants_1.INVITE_DEFAULT_MAX_USES }),
    __metadata("design:type", Number)
], Invitation.prototype, "maxUses", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], Invitation.prototype, "usedCount", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], Invitation.prototype, "expiresAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], Invitation.prototype, "revokedAt", void 0);
exports.Invitation = Invitation = __decorate([
    (0, typeorm_1.Entity)('invitations'),
    (0, typeorm_1.Check)('"maxUses" >= 1'),
    (0, typeorm_1.Check)('"usedCount" >= 0 AND "usedCount" <= "maxUses"')
], Invitation);
//# sourceMappingURL=invitation.entity.js.map