"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.REFRESH_COOKIE = void 0;
exports.refreshCookieOptions = refreshCookieOptions;
exports.REFRESH_COOKIE = 'refresh_token';
function refreshCookieOptions(days, path) {
    const secure = process.env.COOKIE_SECURE
        ? process.env.COOKIE_SECURE === 'true'
        : process.env.NODE_ENV === 'production';
    return {
        httpOnly: true,
        secure,
        sameSite: 'strict',
        path,
        maxAge: days * 24 * 60 * 60 * 1000,
    };
}
//# sourceMappingURL=refresh-cookie.js.map