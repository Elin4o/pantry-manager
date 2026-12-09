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
exports.HouseholdMember = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const household_role_enum_1 = require("../enums/household-role.enum");
const app_base_entity_1 = require("../../../common/entities/app-base.entity");
const user_entity_1 = require("../../users/entities/user.entity");
const household_entity_1 = require("./household.entity");
let HouseholdMember = class HouseholdMember extends app_base_entity_1.AppBaseEntity {
    userId;
    householdId;
    user;
    household;
    role;
    static _OPENAPI_METADATA_FACTORY() {
        return { userId: { required: true, type: () => String }, householdId: { required: true, type: () => String }, user: { required: true, type: () => require("../../users/entities/user.entity").User }, household: { required: true, type: () => require("./household.entity").Household }, role: { required: true, enum: require("../enums/household-role.enum").HouseholdRole } };
    }
};
exports.HouseholdMember = HouseholdMember;
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], HouseholdMember.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], HouseholdMember.prototype, "householdId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, (u) => u.memberships, {
        nullable: false,
        onDelete: 'CASCADE',
    }),
    (0, typeorm_1.JoinColumn)(),
    __metadata("design:type", user_entity_1.User)
], HouseholdMember.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => household_entity_1.Household, (h) => h.members, {
        nullable: false,
        onDelete: 'CASCADE',
    }),
    (0, typeorm_1.JoinColumn)(),
    __metadata("design:type", household_entity_1.Household)
], HouseholdMember.prototype, "household", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: household_role_enum_1.HouseholdRole, default: household_role_enum_1.HouseholdRole.MEMBER }),
    __metadata("design:type", String)
], HouseholdMember.prototype, "role", void 0);
exports.HouseholdMember = HouseholdMember = __decorate([
    (0, typeorm_1.Entity)('household_members'),
    (0, typeorm_1.Unique)(['userId', 'householdId'])
], HouseholdMember);
//# sourceMappingURL=household-member.entity.js.map