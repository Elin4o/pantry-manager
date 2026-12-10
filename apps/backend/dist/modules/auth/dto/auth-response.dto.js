"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AccessTokenResponseDto = exports.UserResponseDto = exports.TokenResponseDto = void 0;
const openapi = require("@nestjs/swagger");
class TokenResponseDto {
    accessToken;
    refreshToken;
    static _OPENAPI_METADATA_FACTORY() {
        return { accessToken: { required: true, type: () => String }, refreshToken: { required: true, type: () => String } };
    }
}
exports.TokenResponseDto = TokenResponseDto;
class UserResponseDto {
    id;
    email;
    displayName;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, email: { required: true, type: () => String }, displayName: { required: true, type: () => String } };
    }
}
exports.UserResponseDto = UserResponseDto;
class AccessTokenResponseDto {
    accessToken;
    static _OPENAPI_METADATA_FACTORY() {
        return { accessToken: { required: true, type: () => String } };
    }
}
exports.AccessTokenResponseDto = AccessTokenResponseDto;
//# sourceMappingURL=auth-response.dto.js.map