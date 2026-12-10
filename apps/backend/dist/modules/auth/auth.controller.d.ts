import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import * as jwtAuthGuard from './guards/jwt-auth.guard';
import { AccessTokenResponseDto, UserResponseDto } from './dto/auth-response.dto';
import { ConfigService } from '@nestjs/config';
import type { Request, Response } from 'express';
export declare class AuthController {
    private readonly authService;
    private readonly config;
    constructor(authService: AuthService, config: ConfigService);
    private cookieOptions;
    private readCookie;
    register(dto: RegisterDto): Promise<UserResponseDto>;
    login(dto: LoginDto, res: Response): Promise<AccessTokenResponseDto>;
    me(user: jwtAuthGuard.AuthUser): Promise<UserResponseDto>;
    refresh(req: Request, res: Response): Promise<AccessTokenResponseDto>;
    logout(req: Request, res: Response): Promise<void>;
}
