"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.REFRESH_COOKIE = void 0;
exports.refreshCookieOptions = refreshCookieOptions;
exports.REFRESH_COOKIE = 'refresh_token';
function refreshCookieOptions(days, path) {
    return {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        path,
        maxAge: days * 24 * 60 * 60 * 1000,
    };
}
//# sourceMappingURL=refresh-cookie.js.map