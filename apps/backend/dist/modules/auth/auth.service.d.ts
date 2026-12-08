import { DataSource } from 'typeorm';
import { RegisterDto } from './dto/register.dto';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';
import { ConfigService } from '@nestjs/config';
import { RefreshTokenDto } from './dto/refresh-token.dto';
export declare class AuthService {
    private readonly dataSource;
    private readonly jwtService;
    private readonly config;
    constructor(dataSource: DataSource, jwtService: JwtService, config: ConfigService);
    register(dto: RegisterDto): Promise<{
        id: string;
        email: string;
        displayName: string;
    }>;
    login(dto: LoginDto): Promise<{
        accessToken: string;
        RefreshToken: string;
    }>;
    me(userId: string): Promise<{
        id: string;
        email: string;
        displayName: string;
    }>;
    refresh(dto: RefreshTokenDto): Promise<{
        accessToken: string;
        RefreshToken: string;
    }>;
    logout(dto: RefreshTokenDto): Promise<void>;
    private issueTokens;
    private hashToken;
}
