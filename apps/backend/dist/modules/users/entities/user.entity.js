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
exports.User = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const app_base_entity_1 = require("../../../common/entities/app-base.entity");
const household_member_entity_1 = require("../../households/entities/household-member.entity");
let User = class User extends app_base_entity_1.AppBaseEntity {
    email;
    passwordHash;
    displayName;
    memberships;
    static _OPENAPI_METADATA_FACTORY() {
        return { email: { required: true, type: () => String }, passwordHash: { required: true, type: () => String }, displayName: { required: true, type: () => String }, memberships: { required: true, type: () => [require("../../households/entities/household-member.entity").HouseholdMember] } };
    }
};
exports.User = User;
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 254, unique: true }),
    __metadata("design:type", String)
], User.prototype, "email", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', select: false }),
    __metadata("design:type", String)
], User.prototype, "passwordHash", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 80 }),
    __metadata("design:type", String)
], User.prototype, "displayName", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => household_member_entity_1.HouseholdMember, (m) => m.user),
    __metadata("design:type", Array)
], User.prototype, "memberships", void 0);
exports.User = User = __decorate([
    (0, typeorm_1.Entity)('users')
], User);
//# sourceMappingURL=user.entity.js.map