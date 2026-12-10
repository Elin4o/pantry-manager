"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShoppingController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const current_user_decorator_1 = require("../auth/decorators/current-user.decorator");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const household_member_guard_1 = require("../households/guards/household-member.guard");
const create_list_item_dto_1 = require("./dto/create-list-item.dto");
const create_shopping_list_dto_1 = require("./dto/create-shopping-list.dto");
const update_list_item_dto_1 = require("./dto/update-list-item.dto");
const shopping_service_1 = require("./shopping.service");
const swagger_1 = require("@nestjs/swagger");
let ShoppingController = class ShoppingController {
    shopping;
    constructor(shopping) {
        this.shopping = shopping;
    }
    findLists(householdId) {
        return this.shopping.findLists(householdId);
    }
    createList(householdId, dto) {
        return this.shopping.createList(householdId, dto);
    }
    findList(householdId, listId) {
        return this.shopping.findList(householdId, listId);
    }
    renameList(householdId, listId, dto) {
        return this.shopping.renameList(householdId, listId, dto);
    }
    removeList(householdId, listId) {
        return this.shopping.removeList(householdId, listId);
    }
    addItem(householdId, listId, dto) {
        return this.shopping.addItem(householdId, listId, dto);
    }
    updateItem(householdId, listId, itemId, dto) {
        return this.shopping.updateItem(householdId, listId, itemId, dto);
    }
    removeItem(householdId, listId, itemId) {
        return this.shopping.removeItem(householdId, listId, itemId);
    }
    transfer(householdId, listId, user) {
        return this.shopping.transferCompleted(householdId, listId, user.id);
    }
};
exports.ShoppingController = ShoppingController;
__decorate([
    (0, common_1.Get)(),
    openapi.ApiResponse({ status: 200, type: [require("./dto/shopping-response.dto").ShoppingListResponseDto] }),
    __param(0, (0, common_1.Param)('householdId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ShoppingController.prototype, "findLists", null);
__decorate([
    (0, common_1.Post)(),
    openapi.ApiResponse({ status: 201, type: require("./dto/shopping-response.dto").ShoppingListResponseDto }),
    __param(0, (0, common_1.Param)('householdId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_shopping_list_dto_1.CreateShoppingListDto]),
    __metadata("design:returntype", Promise)
], ShoppingController.prototype, "createList", null);
__decorate([
    (0, common_1.Get)(':listId'),
    openapi.ApiResponse({ status: 200, type: require("./dto/shopping-response.dto").ShoppingListDetailDto }),
    __param(0, (0, common_1.Param)('householdId')),
    __param(1, (0, common_1.Param)('listId', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], ShoppingController.prototype, "findList", null);
__decorate([
    (0, common_1.Patch)(':listId'),
    openapi.ApiResponse({ status: 200, type: require("./dto/shopping-response.dto").ShoppingListResponseDto }),
    __param(0, (0, common_1.Param)('householdId')),
    __param(1, (0, common_1.Param)('listId', common_1.ParseUUIDPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, create_shopping_list_dto_1.CreateShoppingListDto]),
    __metadata("design:returntype", Promise)
], ShoppingController.prototype, "renameList", null);
__decorate([
    (0, common_1.Delete)(':listId'),
    (0, common_1.HttpCode)(204),
    openapi.ApiResponse({ status: 204 }),
    __param(0, (0, common_1.Param)('householdId')),
    __param(1, (0, common_1.Param)('listId', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], ShoppingController.prototype, "removeList", null);
__decorate([
    (0, common_1.Post)(':listId/items'),
    openapi.ApiResponse({ status: 201, type: require("./dto/shopping-response.dto").ShoppingListItemResponseDto }),
    __param(0, (0, common_1.Param)('householdId')),
    __param(1, (0, common_1.Param)('listId', common_1.ParseUUIDPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, create_list_item_dto_1.CreateListItemDto]),
    __metadata("design:returntype", Promise)
], ShoppingController.prototype, "addItem", null);
__decorate([
    (0, common_1.Patch)(':listId/items/:itemId'),
    openapi.ApiResponse({ status: 200, type: require("./dto/shopping-response.dto").ShoppingListItemResponseDto }),
    __param(0, (0, common_1.Param)('householdId')),
    __param(1, (0, common_1.Param)('listId', common_1.ParseUUIDPipe)),
    __param(2, (0, common_1.Param)('itemId', common_1.ParseUUIDPipe)),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, update_list_item_dto_1.UpdateListItemDto]),
    __metadata("design:returntype", Promise)
], ShoppingController.prototype, "updateItem", null);
__decorate([
    (0, common_1.Delete)(':listId/items/:itemId'),
    (0, common_1.HttpCode)(204),
    openapi.ApiResponse({ status: 204 }),
    __param(0, (0, common_1.Param)('householdId')),
    __param(1, (0, common_1.Param)('listId', common_1.ParseUUIDPipe)),
    __param(2, (0, common_1.Param)('itemId', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], ShoppingController.prototype, "removeItem", null);
__decorate([
    (0, common_1.Post)(':listId/transfer'),
    (0, common_1.HttpCode)(200),
    openapi.ApiResponse({ status: 200, type: require("./dto/shopping-response.dto").TransferResultDto }),
    __param(0, (0, common_1.Param)('householdId')),
    __param(1, (0, common_1.Param)('listId', common_1.ParseUUIDPipe)),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], ShoppingController.prototype, "transfer", null);
exports.ShoppingController = ShoppingController = __decorate([
    (0, common_1.Controller)('households/:householdId/shopping-lists'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, household_member_guard_1.HouseholdMemberGuard),
    __metadata("design:paramtypes", [shopping_service_1.ShoppingService])
], ShoppingController);
//# sourceMappingURL=shopping.controller.js.map