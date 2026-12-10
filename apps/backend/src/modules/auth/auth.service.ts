import { DataSource, QueryFailedError } from 'typeorm';
import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import * as argon2 from 'argon2';
import { User } from '../users/entities/user.entity';
import { Household } from '../households/entities/household.entity';
import { HouseholdMember } from '../households/entities/household-member.entity';
import { HouseholdRole } from '../households/enums/household-role.enum';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';
import { ConfigService } from '@nestjs/config';
import { createHash, randomBytes } from 'crypto';
import { EntityManager } from 'typeorm';
import { RefreshToken } from './entities/refresh-token.entity';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { TokenResponseDto, UserResponseDto } from './dto/auth-response.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly dataSource: DataSource,
    private readonly jwtService: JwtService,
    private readonly config: ConfigService,
  ) {}

  async register(dto: RegisterDto): Promise<UserResponseDto> {
    const passwordHash = await argon2.hash(dto.password);

    try {
      return await this.dataSource.transaction(async (manager) => {
        const user = await manager.save(
          manager.create(User, {
            email: dto.email.toLowerCase(),
            displayName: dto.displayName,
            passwordHash,
          }),
        );
        const household = await manager.save(
          manager.create(Household, { name: 'My home' }),
        );
        await manager.save(
          manager.create(HouseholdMember, {
            userId: user.id,
            householdId: household.id,
            role: HouseholdRole.OWNER,
          }),
        );

        return {
          id: user.id,
          email: user.email,
          displayName: user.displayName,
        };
      });
    } catch (error) {
      if (
        error instanceof QueryFailedError &&
        (error.driverError as { code?: string }).code === '23505'
      ) {
        throw new ConflictException('The email is already in use.');
      }

      throw error;
    }
  }

  async login(dto: LoginDto): Promise<TokenResponseDto> {
    const user = await this.dataSource
      .getRepository(User)
      .createQueryBuilder('user')
      .addSelect('user.passwordHash')
      .where('user.email = :email', { email: dto.email })
      .getOne();

    if (!user || !(await argon2.verify(user.passwordHash, dto.password))) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return this.issueTokens(user.id, this.dataSource.manager);
  }

  async me(userId: string): Promise<UserResponseDto> {
    const user = await this.dataSource
      .getRepository(User)
      .findOneBy({ id: userId });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return { id: user.id, email: user.email, displayName: user.displayName };
  }

  async refresh(dto: RefreshTokenDto): Promise<TokenResponseDto> {
    const [id, secret] = dto.refreshToken.split('.');
    const tokenHash = this.hashToken(secret);

    const tokens = await this.dataSource.transaction(async (manager) => {
      const stored = await manager.findOneBy(RefreshToken, { id, tokenHash });
      if (!stored) return null;

      const { affected } = await manager.delete(RefreshToken, { id });
      if (affected !== 1 || stored.expiresAt < new Date()) return null;

      return this.issueTokens(stored.userId, manager);
    });
    if (!tokens) throw new UnauthorizedException();
    return tokens;
  }

  async logout(dto: RefreshTokenDto): Promise<void> {
    const [id, secret] = dto.refreshToken.split('.');
    await this.dataSource.manager.delete(RefreshToken, {
      id,
      tokenHash: this.hashToken(secret),
    });
  }

  private async issueTokens(
    userId: string,
    manager: EntityManager,
  ): Promise<TokenResponseDto> {
    const secret = randomBytes(32).toString('base64url');
    const days = Number(this.config.getOrThrow('REFRESH_TOKEN_DAYS'));

    const stored = await manager.save(
      manager.create(RefreshToken, {
        userId,
        tokenHash: this.hashToken(secret),
        expiresAt: new Date(Date.now() + days * 24 * 60 * 60 * 1000),
      }),
    );

    return {
      accessToken: await this.jwtService.signAsync({ sub: userId }),
      refreshToken: `${stored.id}.${secret}`,
    };
  }

  private hashToken(secret: string): string {
    return createHash('sha256').update(secret).digest('hex');
  }
}
