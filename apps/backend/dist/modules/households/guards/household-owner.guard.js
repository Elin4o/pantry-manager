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
exports.HouseholdOwnerGuard = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const class_validator_1 = require("class-validator");
const typeorm_2 = require("typeorm");
const household_member_entity_1 = require("../entities/household-member.entity");
const household_role_enum_1 = require("../enums/household-role.enum");
let HouseholdOwnerGuard = class HouseholdOwnerGuard {
    members;
    constructor(members) {
        this.members = members;
    }
    async canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const userId = request.user?.id;
        const { householdId } = request.params;
        const membership = userId && typeof householdId === 'string' && (0, class_validator_1.isUUID)(householdId)
            ? await this.members.findOneBy({ userId, householdId })
            : null;
        if (!membership)
            throw new common_1.NotFoundException();
        if (membership.role !== household_role_enum_1.HouseholdRole.OWNER)
            throw new common_1.ForbiddenException();
        return true;
    }
};
exports.HouseholdOwnerGuard = HouseholdOwnerGuard;
exports.HouseholdOwnerGuard = HouseholdOwnerGuard = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(household_member_entity_1.HouseholdMember)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], HouseholdOwnerGuard);
//# sourceMappingURL=household-owner.guard.js.map