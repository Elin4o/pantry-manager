"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HouseholdsController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const jwtAuthGuard = __importStar(require("../auth/guards/jwt-auth.guard"));
const households_service_1 = require("./households.service");
const current_user_decorator_1 = require("../auth/decorators/current-user.decorator");
const create_household_dto_1 = require("./dto/create-household.dto");
const household_member_guard_1 = require("./guards/household-member.guard");
const swagger_1 = require("@nestjs/swagger");
const household_owner_guard_1 = require("./guards/household-owner.guard");
const invitation_dto_1 = require("./dto/invitation.dto");
const invitations_service_1 = require("./invitations.service");
let HouseholdsController = class HouseholdsController {
    householdsService;
    invitations;
    constructor(householdsService, invitations) {
        this.householdsService = householdsService;
        this.invitations = invitations;
    }
    findMine(user) {
        return this.householdsService.findMine(user.id);
    }
    create(user, dto) {
        return this.householdsService.create(user.id, dto);
    }
    findOne(householdId) {
        return this.householdsService.findOne(householdId);
    }
    rename(householdId, dto) {
        return this.householdsService.rename(householdId, dto.name);
    }
    delete(householdId, dto) {
        return this.householdsService.delete(householdId, dto.name);
    }
    listMembers(householdId) {
        return this.householdsService.listMembers(householdId);
    }
    removeMember(householdId, memberId) {
        return this.householdsService.removeMember(householdId, memberId);
    }
    leave(householdId, user) {
        return this.householdsService.leave(householdId, user.id);
    }
    remove(householdId, confirmName) {
        return this.householdsService.remove(householdId, confirmName);
    }
    createInvitation(householdId, user, dto) {
        return this.invitations.create(householdId, user.id, dto);
    }
    listInvitations(householdId) {
        return this.invitations.listActive(householdId);
    }
    revokeInvitation(householdId, invitationId) {
        return this.invitations.revoke(householdId, invitationId);
    }
};
exports.HouseholdsController = HouseholdsController;
__decorate([
    (0, common_1.Get)(),
    openapi.ApiResponse({ status: 200, type: [require("./dto/household-summary.dto").HouseholdSummaryDto] }),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], HouseholdsController.prototype, "findMine", null);
__decorate([
    (0, common_1.Post)(),
    openapi.ApiResponse({ status: 201, type: require("./dto/household-response.dto").HouseholdResponseDto }),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, create_household_dto_1.CreateHouseholdDto]),
    __metadata("design:returntype", Promise)
], HouseholdsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(':householdId'),
    (0, common_1.UseGuards)(household_member_guard_1.HouseholdMemberGuard),
    openapi.ApiResponse({ status: 200, type: require("./dto/household-response.dto").HouseholdResponseDto }),
    __param(0, (0, common_1.Param)('householdId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], HouseholdsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':householdId'),
    (0, common_1.UseGuards)(household_owner_guard_1.HouseholdOwnerGuard),
    openapi.ApiResponse({ status: 200, type: require("./dto/household-response.dto").HouseholdResponseDto }),
    __param(0, (0, common_1.Param)('householdId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_household_dto_1.CreateHouseholdDto]),
    __metadata("design:returntype", Promise)
], HouseholdsController.prototype, "rename", null);
__decorate([
    (0, common_1.Delete)(':householdId'),
    (0, common_1.UseGuards)(household_owner_guard_1.HouseholdOwnerGuard),
    (0, common_1.HttpCode)(204),
    openapi.ApiResponse({ status: 204 }),
    __param(0, (0, common_1.Param)('householdId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_household_dto_1.CreateHouseholdDto]),
    __metadata("design:returntype", void 0)
], HouseholdsController.prototype, "delete", null);
__decorate([
    (0, common_1.Get)(':householdId/members'),
    (0, common_1.UseGuards)(household_member_guard_1.HouseholdMemberGuard),
    openapi.ApiResponse({ status: 200, type: [require("./dto/member.dto").MemberResponseDto] }),
    __param(0, (0, common_1.Param)('householdId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], HouseholdsController.prototype, "listMembers", null);
__decorate([
    (0, common_1.Delete)(':householdId/members/:memberId'),
    (0, common_1.HttpCode)(204),
    (0, common_1.UseGuards)(household_owner_guard_1.HouseholdOwnerGuard),
    openapi.ApiResponse({ status: 204 }),
    __param(0, (0, common_1.Param)('householdId')),
    __param(1, (0, common_1.Param)('memberId', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], HouseholdsController.prototype, "removeMember", null);
__decorate([
    (0, common_1.Post)(':householdId/leave'),
    (0, common_1.HttpCode)(204),
    (0, common_1.UseGuards)(household_member_guard_1.HouseholdMemberGuard),
    openapi.ApiResponse({ status: 204 }),
    __param(0, (0, common_1.Param)('householdId')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], HouseholdsController.prototype, "leave", null);
__decorate([
    openapi.ApiQuery({ name: "confirmName", required: false }),
    (0, common_1.Delete)(':householdId'),
    (0, common_1.HttpCode)(204),
    (0, common_1.UseGuards)(household_owner_guard_1.HouseholdOwnerGuard),
    openapi.ApiResponse({ status: 204 }),
    __param(0, (0, common_1.Param)('householdId')),
    __param(1, (0, common_1.Query)('confirmName')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], HouseholdsController.prototype, "remove", null);
__decorate([
    (0, common_1.Post)(':householdId/invitations'),
    (0, common_1.UseGuards)(household_owner_guard_1.HouseholdOwnerGuard),
    openapi.ApiResponse({ status: 201, type: require("./dto/invitation.dto").InvitationCreatedDto }),
    __param(0, (0, common_1.Param)('householdId')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, invitation_dto_1.CreateInvitationDto]),
    __metadata("design:returntype", Promise)
], HouseholdsController.prototype, "createInvitation", null);
__decorate([
    (0, common_1.Get)(':householdId/invitations'),
    (0, common_1.UseGuards)(household_owner_guard_1.HouseholdOwnerGuard),
    openapi.ApiResponse({ status: 200, type: [require("./dto/invitation.dto").InvitationSummaryDto] }),
    __param(0, (0, common_1.Param)('householdId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], HouseholdsController.prototype, "listInvitations", null);
__decorate([
    (0, common_1.Delete)(':householdId/invitations/:invitationId'),
    (0, common_1.HttpCode)(204),
    (0, common_1.UseGuards)(household_owner_guard_1.HouseholdOwnerGuard),
    openapi.ApiResponse({ status: 204 }),
    __param(0, (0, common_1.Param)('householdId')),
    __param(1, (0, common_1.Param)('invitationId', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], HouseholdsController.prototype, "revokeInvitation", null);
exports.HouseholdsController = HouseholdsController = __decorate([
    (0, common_1.Controller)('households'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwtAuthGuard.JwtAuthGuard),
    __metadata("design:paramtypes", [households_service_1.HouseholdsService,
        invitations_service_1.InvitationsService])
], HouseholdsController);
//# sourceMappingURL=households.controller.js.map