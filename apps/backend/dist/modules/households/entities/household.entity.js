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
exports.Household = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const app_base_entity_1 = require("../../../common/entities/app-base.entity");
const household_member_entity_1 = require("./household-member.entity");
let Household = class Household extends app_base_entity_1.AppBaseEntity {
    name;
    members;
    static _OPENAPI_METADATA_FACTORY() {
        return { name: { required: true, type: () => String }, members: { required: true, type: () => [require("./household-member.entity").HouseholdMember] } };
    }
};
exports.Household = Household;
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 100 }),
    __metadata("design:type", String)
], Household.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => household_member_entity_1.HouseholdMember, (m) => m.household),
    __metadata("design:type", Array)
], Household.prototype, "members", void 0);
exports.Household = Household = __decorate([
    (0, typeorm_1.Entity)('households')
], Household);
//# sourceMappingURL=household.entity.js.map