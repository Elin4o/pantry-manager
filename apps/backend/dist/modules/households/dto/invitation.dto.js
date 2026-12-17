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
exports.AcceptResultDto = exports.InvitationPreviewDto = exports.InvitationSummaryDto = exports.InvitationCreatedDto = exports.CreateInvitationDto = void 0;
const openapi = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const households_constants_1 = require("../households.constants");
class CreateInvitationDto {
    maxUses;
    static _OPENAPI_METADATA_FACTORY() {
        return { maxUses: { required: false, type: () => Number, minimum: 1, maximum: households_constants_1.INVITE_MAX_USES_LIMIT } };
    }
}
exports.CreateInvitationDto = CreateInvitationDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(households_constants_1.INVITE_MAX_USES_LIMIT),
    __metadata("design:type", Number)
], CreateInvitationDto.prototype, "maxUses", void 0);
class InvitationCreatedDto {
    id;
    token;
    maxUses;
    expiresAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, token: { required: true, type: () => String }, maxUses: { required: true, type: () => Number }, expiresAt: { required: true, type: () => Date } };
    }
}
exports.InvitationCreatedDto = InvitationCreatedDto;
class InvitationSummaryDto {
    id;
    createdAt;
    expiresAt;
    maxUses;
    usedCount;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, createdAt: { required: true, type: () => Date }, expiresAt: { required: true, type: () => Date }, maxUses: { required: true, type: () => Number }, usedCount: { required: true, type: () => Number } };
    }
}
exports.InvitationSummaryDto = InvitationSummaryDto;
class InvitationPreviewDto {
    householdName;
    static _OPENAPI_METADATA_FACTORY() {
        return { householdName: { required: true, type: () => String } };
    }
}
exports.InvitationPreviewDto = InvitationPreviewDto;
class AcceptResultDto {
    householdId;
    alreadyMember;
    static _OPENAPI_METADATA_FACTORY() {
        return { householdId: { required: true, type: () => String }, alreadyMember: { required: true, type: () => Boolean } };
    }
}
exports.AcceptResultDto = AcceptResultDto;
//# sourceMappingURL=invitation.dto.js.map