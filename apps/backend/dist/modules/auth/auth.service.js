"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var AuthService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const typeorm_1 = require("typeorm");
const common_1 = require("@nestjs/common");
const argon2 = __importStar(require("argon2"));
const user_entity_1 = require("../users/entities/user.entity");
const household_entity_1 = require("../households/entities/household.entity");
const household_member_entity_1 = require("../households/entities/household-member.entity");
const household_role_enum_1 = require("../households/enums/household-role.enum");
const jwt_1 = require("@nestjs/jwt");
const config_1 = require("@nestjs/config");
const crypto_1 = require("crypto");
const refresh_token_entity_1 = require("./entities/refresh-token.entity");
let AuthService = class AuthService {
    static { AuthService_1 = this; }
    dataSource;
    jwtService;
    config;
    constructor(dataSource, jwtService, config) {
        this.dataSource = dataSource;
        this.jwtService = jwtService;
        this.config = config;
    }
    static REFRESH_FORMAT = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}\.[A-Za-z0-9_-]{43}$/;
    async register(dto) {
        const passwordHash = await argon2.hash(dto.password);
        try {
            return await this.dataSource.transaction(async (manager) => {
                const user = await manager.save(manager.create(user_entity_1.User, {
                    email: dto.email.toLowerCase(),
                    displayName: dto.displayName,
                    passwordHash,
                }));
                const household = await manager.save(manager.create(household_entity_1.Household, { name: 'My home' }));
                await manager.save(manager.create(household_member_entity_1.HouseholdMember, {
                    userId: user.id,
                    householdId: household.id,
                    role: household_role_enum_1.HouseholdRole.OWNER,
                }));
                return {
                    id: user.id,
                    email: user.email,
                    displayName: user.displayName,
                };
            });
        }
        catch (error) {
            if (error instanceof typeorm_1.QueryFailedError &&
                error.driverError.code === '23505') {
                throw new common_1.ConflictException('The email is already in use.');
            }
            throw error;
        }
    }
    async login(dto) {
        const user = await this.dataSource
            .getRepository(user_entity_1.User)
            .createQueryBuilder('user')
            .addSelect('user.passwordHash')
            .where('user.email = :email', { email: dto.email })
            .getOne();
        if (!user || !(await argon2.verify(user.passwordHash, dto.password))) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        return this.issueTokens(user.id, this.dataSource.manager);
    }
    async me(userId) {
        const user = await this.dataSource
            .getRepository(user_entity_1.User)
            .findOneBy({ id: userId });
        if (!user) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        return { id: user.id, email: user.email, displayName: user.displayName };
    }
    async refresh(rawToken) {
        const parsed = this.parseRefreshToken(rawToken);
        if (!parsed)
            throw new common_1.UnauthorizedException();
        const [id, secret] = parsed;
        const tokenHash = this.hashToken(secret);
        const tokens = await this.dataSource.transaction(async (manager) => {
            const stored = await manager.findOneBy(refresh_token_entity_1.RefreshToken, { id, tokenHash });
            if (!stored)
                return null;
            const { affected } = await manager.delete(refresh_token_entity_1.RefreshToken, { id });
            if (affected !== 1 || stored.expiresAt < new Date())
                return null;
            return this.issueTokens(stored.userId, manager);
        });
        if (!tokens)
            throw new common_1.UnauthorizedException();
        return tokens;
    }
    async logout(rawToken) {
        const parsed = this.parseRefreshToken(rawToken);
        if (!parsed)
            return;
        const [id, secret] = parsed;
        await this.dataSource.manager.delete(refresh_token_entity_1.RefreshToken, {
            id,
            tokenHash: this.hashToken(secret),
        });
    }
    async issueTokens(userId, manager) {
        const secret = (0, crypto_1.randomBytes)(32).toString('base64url');
        const days = Number(this.config.getOrThrow('REFRESH_TOKEN_DAYS'));
        const stored = await manager.save(manager.create(refresh_token_entity_1.RefreshToken, {
            userId,
            tokenHash: this.hashToken(secret),
            expiresAt: new Date(Date.now() + days * 24 * 60 * 60 * 1000),
        }));
        return {
            accessToken: await this.jwtService.signAsync({ sub: userId }),
            refreshToken: `${stored.id}.${secret}`,
        };
    }
    hashToken(secret) {
        return (0, crypto_1.createHash)('sha256').update(secret).digest('hex');
    }
    parseRefreshToken(raw) {
        if (!AuthService_1.REFRESH_FORMAT.test(raw))
            return null;
        const [id, secret] = raw.split('.');
        return [id, secret];
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = AuthService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeorm_1.DataSource,
        jwt_1.JwtService,
        config_1.ConfigService])
], AuthService);
//# sourceMappingURL=auth.service.js.map