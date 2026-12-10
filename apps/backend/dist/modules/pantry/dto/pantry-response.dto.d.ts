import { PantryItem } from '../entities/pantry-item.entity';
declare const PantryItemResponseDto_base: import("@nestjs/common", { with: { "resolution-mode": "import" } }).Type<Omit<PantryItem, "household" | "createdBy">>;
export declare class PantryItemResponseDto extends PantryItemResponseDto_base {
}
export declare class PantryListResponseDto {
    data: PantryItemResponseDto[];
    total: number;
    page: number;
    limit: number;
}
export {};
