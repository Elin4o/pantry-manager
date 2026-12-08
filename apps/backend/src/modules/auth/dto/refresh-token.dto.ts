import { Matches } from 'class-validator';

export class RefreshTokenDto {
  @Matches(/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}\.[A-Za-z0-9_-]{43}$/)
  refreshToken!: string;
}
