import {
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  Req,
  Res,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import * as jwtAuthGuard from './guards/jwt-auth.guard';
import { CurrentUser } from './decorators/current-user.decorator';
import { ThrottlerGuard } from '@nestjs/throttler';
import { ApiBearerAuth } from '@nestjs/swagger';
import {
  AccessTokenResponseDto,
  UserResponseDto,
} from './dto/auth-response.dto';
import { ConfigService } from '@nestjs/config';
import { REFRESH_COOKIE, refreshCookieOptions } from './refresh-cookie';
import type { Request, Response } from 'express';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly config: ConfigService,
  ) {}

  private cookieOptions() {
    return refreshCookieOptions(
      Number(this.config.getOrThrow('REFRESH_TOKEN_DAYS')),
      this.config.get<string>('REFRESH_COOKIE_PATH', '/auth'),
    );
  }

  private readCookie(req: Request): string | undefined {
    return (req.cookies as Record<string, string | undefined>)[REFRESH_COOKIE];
  }

  @Post('register')
  @UseGuards(ThrottlerGuard)
  async register(@Body() dto: RegisterDto): Promise<UserResponseDto> {
    return this.authService.register(dto);
  }

  @Post('login')
  @HttpCode(200)
  @UseGuards(ThrottlerGuard)
  async login(
    @Body() dto: LoginDto,
    @Res({ passthrough: true }) res: Response,
  ): Promise<AccessTokenResponseDto> {
    const { accessToken, refreshToken } = await this.authService.login(dto);
    res.cookie(REFRESH_COOKIE, refreshToken, this.cookieOptions());
    return { accessToken };
  }

  @Get('me')
  @ApiBearerAuth()
  @UseGuards(jwtAuthGuard.JwtAuthGuard)
  me(@CurrentUser() user: jwtAuthGuard.AuthUser): Promise<UserResponseDto> {
    return this.authService.me(user.id);
  }

  @Post('refresh')
  @HttpCode(200)
  async refresh(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ): Promise<AccessTokenResponseDto> {
    const raw = this.readCookie(req);
    if (!raw) throw new UnauthorizedException();
    const { accessToken, refreshToken } = await this.authService.refresh(raw);
    res.cookie(REFRESH_COOKIE, refreshToken, this.cookieOptions());
    return { accessToken };
  }

  @Post('logout')
  @HttpCode(204)
  async logout(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ): Promise<void> {
    const raw = this.readCookie(req);
    if (raw) await this.authService.logout(raw);
    res.clearCookie(REFRESH_COOKIE, this.cookieOptions());
  }
}
