import type { CookieOptions } from 'express';

export const REFRESH_COOKIE = 'refresh_token';

export function refreshCookieOptions(
  days: number,
  path: string,
): CookieOptions {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path,
    maxAge: days * 24 * 60 * 60 * 1000,
  };
}
