import type { CookieOptions } from 'express';
export declare const REFRESH_COOKIE = "refresh_token";
export declare function refreshCookieOptions(days: number, path: string): CookieOptions;
