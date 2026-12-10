"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HouseholdResponseDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const household_entity_1 = require("../entities/household.entity");
class HouseholdResponseDto extends (0, swagger_1.OmitType)(household_entity_1.Household, [
    'members',
]) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.HouseholdResponseDto = HouseholdResponseDto;
//# sourceMappingURL=household-response.dto.js.map