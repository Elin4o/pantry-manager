"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HouseholdSummaryDto = void 0;
const openapi = require("@nestjs/swagger");
class HouseholdSummaryDto {
    id;
    name;
    role;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, name: { required: true, type: () => String }, role: { required: true, enum: require("../enums/household-role.enum").HouseholdRole } };
    }
}
exports.HouseholdSummaryDto = HouseholdSummaryDto;
//# sourceMappingURL=household-summary.dto.js.map