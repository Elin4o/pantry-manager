import { CreateListItemDto } from './create-list-item.dto';
declare const UpdateListItemDto_base: import("@nestjs/mapped-types", { with: { "resolution-mode": "import" } }).MappedType<Partial<CreateListItemDto>>;
export declare class UpdateListItemDto extends UpdateListItemDto_base {
    isCompleted?: boolean;
}
export {};
