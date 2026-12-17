import { createHash, randomBytes } from 'crypto';

export const TOKEN_FORMAT = /^[A-Za-z0-9_-]{43}$/;

export const generateToken = (): string =>
  randomBytes(32).toString('base64url');

export const hashToken = (token: string): string =>
  createHash('sha256').update(token).digest('hex');
