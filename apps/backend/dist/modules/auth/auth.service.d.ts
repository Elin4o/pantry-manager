import { DataSource } from 'typeorm';
import { RegisterDto } from './dto/register.dto';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';
import { ConfigService } from '@nestjs/config';
import { TokenResponseDto, UserResponseDto } from './dto/auth-response.dto';
export declare class AuthService {
    private readonly dataSource;
    private readonly jwtService;
    private readonly config;
    constructor(dataSource: DataSource, jwtService: JwtService, config: ConfigService);
    private static readonly REFRESH_FORMAT;
    register(dto: RegisterDto): Promise<UserResponseDto>;
    login(dto: LoginDto): Promise<TokenResponseDto>;
    me(userId: string): Promise<UserResponseDto>;
    refresh(rawToken: string): Promise<TokenResponseDto>;
    logout(rawToken: string): Promise<void>;
    private issueTokens;
    private hashToken;
    private parseRefreshToken;
}
