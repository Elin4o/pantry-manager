import { CanActivate, ExecutionContext } from '@nestjs/common';
import { Repository } from 'typeorm';
import { HouseholdMember } from '../entities/household-member.entity';
export declare class HouseholdOwnerGuard implements CanActivate {
    private readonly members;
    constructor(members: Repository<HouseholdMember>);
    canActivate(context: ExecutionContext): Promise<boolean>;
}
