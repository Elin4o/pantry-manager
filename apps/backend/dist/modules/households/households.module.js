"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HouseholdsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const household_member_entity_1 = require("./entities/household-member.entity");
const household_entity_1 = require("./entities/household.entity");
const households_service_1 = require("./households.service");
const households_controller_1 = require("./households.controller");
const invitation_entity_1 = require("./entities/invitation.entity");
const invitations_service_1 = require("./invitations.service");
const invitations_controller_1 = require("./invitations.controller");
let HouseholdsModule = class HouseholdsModule {
};
exports.HouseholdsModule = HouseholdsModule;
exports.HouseholdsModule = HouseholdsModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([household_entity_1.Household, household_member_entity_1.HouseholdMember, invitation_entity_1.Invitation])],
        providers: [households_service_1.HouseholdsService, invitations_service_1.InvitationsService],
        controllers: [households_controller_1.HouseholdsController, invitations_controller_1.InvitationsController],
        exports: [typeorm_1.TypeOrmModule],
    })
], HouseholdsModule);
//# sourceMappingURL=households.module.js.map