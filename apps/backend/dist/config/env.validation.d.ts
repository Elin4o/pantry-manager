declare class EnvironmentVariables {
    DB_HOST: string;
    DB_PORT: number;
    DB_USERNAME: string;
    DB_PASSWORD: string;
    DB_DATABASE: string;
    JWT_SECRET: string;
    JWT_EXPIRES_IN_SECONDS: number;
    REFRESH_TOKEN_DAYS: number;
    PORT?: number;
    CORS_ORIGINS?: string;
    REFRESH_COOKIE_PATH?: string;
    TRUST_PROXY_HOPS?: number;
    COOKIE_SECURE?: string;
}
export declare function validateEnv(config: Record<string, unknown>): EnvironmentVariables;
export {};
