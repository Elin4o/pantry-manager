import { DataSource } from 'typeorm';
import { Household } from './entities/household.entity';
import { CreateHouseholdDto } from './dto/create-household.dto';
import { HouseholdSummaryDto } from './dto/household-summary.dto';
import { MemberResponseDto } from './dto/member.dto';
export declare class HouseholdsService {
    private readonly dataSource;
    constructor(dataSource: DataSource);
    findMine(userId: string): Promise<HouseholdSummaryDto[]>;
    findOne(id: string): Promise<Household>;
    create(userId: string, dto: CreateHouseholdDto): Promise<Household>;
    rename(id: string, name: string): Promise<Household>;
    delete(id: string, name: string): Promise<void>;
    listMembers(householdId: string): Promise<MemberResponseDto[]>;
    removeMember(householdId: string, memberId: string): Promise<void>;
    leave(householdId: string, userId: string): Promise<void>;
    remove(householdId: string, confirmName: string | undefined): Promise<void>;
}
