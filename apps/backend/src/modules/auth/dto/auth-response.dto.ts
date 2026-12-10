export class TokenResponseDto {
  accessToken!: string;
  refreshToken!: string;
}

export class UserResponseDto {
  id!: string;
  email!: string;
  displayName!: string;
}

export class AccessTokenResponseDto {
  accessToken!: string;
}
