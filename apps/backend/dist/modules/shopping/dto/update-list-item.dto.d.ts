import { CreateListItemDto } from './create-list-item.dto';
declare const UpdateListItemDto_base: import("@nestjs/common", { with: { "resolution-mode": "import" } }).Type<Partial<CreateListItemDto>>;
export declare class UpdateListItemDto extends UpdateListItemDto_base {
    isCompleted?: boolean;
}
export {};
