import { DataSource } from 'typeorm';
import { RegisterDto } from './dto/register.dto';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';
import { ConfigService } from '@nestjs/config';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { TokenResponseDto, UserResponseDto } from './dto/auth-response.dto';
export declare class AuthService {
    private readonly dataSource;
    private readonly jwtService;
    private readonly config;
    constructor(dataSource: DataSource, jwtService: JwtService, config: ConfigService);
    register(dto: RegisterDto): Promise<UserResponseDto>;
    login(dto: LoginDto): Promise<TokenResponseDto>;
    me(userId: string): Promise<UserResponseDto>;
    refresh(dto: RefreshTokenDto): Promise<TokenResponseDto>;
    logout(dto: RefreshTokenDto): Promise<void>;
    private issueTokens;
    private hashToken;
}
