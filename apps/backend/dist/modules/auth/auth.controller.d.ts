import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import * as jwtAuthGuard from './guards/jwt-auth.guard';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { TokenResponseDto, UserResponseDto } from './dto/auth-response.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(dto: RegisterDto): Promise<UserResponseDto>;
    login(dto: LoginDto): Promise<TokenResponseDto>;
    me(user: jwtAuthGuard.AuthUser): Promise<UserResponseDto>;
    refresh(dto: RefreshTokenDto): Promise<TokenResponseDto>;
    logout(dto: RefreshTokenDto): Promise<void>;
}
