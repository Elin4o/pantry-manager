import type { CookieOptions } from 'express';

export const REFRESH_COOKIE = 'refresh_token';

export function refreshCookieOptions(
  days: number,
  path: string,
): CookieOptions {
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
