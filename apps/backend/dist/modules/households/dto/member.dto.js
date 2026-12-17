"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MemberResponseDto = void 0;
const openapi = require("@nestjs/swagger");
class MemberResponseDto {
    id;
    userId;
    displayName;
    role;
    joinedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, userId: { required: true, type: () => String }, displayName: { required: true, type: () => String }, role: { required: true, enum: require("../enums/household-role.enum").HouseholdRole }, joinedAt: { required: true, type: () => Date } };
    }
}
exports.MemberResponseDto = MemberResponseDto;
//# sourceMappingURL=member.dto.js.map