import { DataSource } from 'typeorm';
import { RegisterDto } from './dto/register.dto';
export declare class AuthService {
    private readonly dataSource;
    constructor(dataSource: DataSource);
    register(dto: RegisterDto): Promise<{
        id: string;
        email: string;
        displayName: string;
    }>;
}
