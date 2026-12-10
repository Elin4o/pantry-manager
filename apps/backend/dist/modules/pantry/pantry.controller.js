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
exports.MyPantryController = exports.PantryController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const current_user_decorator_1 = require("../auth/decorators/current-user.decorator");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const household_member_guard_1 = require("../households/guards/household-member.guard");
const change_status_dto_1 = require("./dto/change-status.dto");
const create_pantry_item_dto_1 = require("./dto/create-pantry-item.dto");
const pantry_query_dto_1 = require("./dto/pantry-query.dto");
const update_pantry_item_dto_1 = require("./dto/update-pantry-item.dto");
const pantry_service_1 = require("./pantry.service");
const swagger_1 = require("@nestjs/swagger");
let PantryController = class PantryController {
    pantry;
    constructor(pantry) {
        this.pantry = pantry;
    }
    findAll(householdId, query) {
        return this.pantry.findAll({ householdId }, query);
    }
    create(householdId, user, dto) {
        return this.pantry.create(householdId, user.id, dto);
    }
    findOne(householdId, id) {
        return this.pantry.findOne(householdId, id);
    }
    update(householdId, id, dto) {
        return this.pantry.update(householdId, id, dto);
    }
    changeStatus(householdId, id, dto) {
        return this.pantry.changeStatus(householdId, id, dto.status);
    }
    remove(householdId, id) {
        return this.pantry.remove(householdId, id);
    }
};
exports.PantryController = PantryController;
__decorate([
    (0, common_1.Get)(),
    openapi.ApiResponse({ status: 200, type: require("./dto/pantry-response.dto").PantryListResponseDto }),
    __param(0, (0, common_1.Param)('householdId')),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, pantry_query_dto_1.PantryQueryDto]),
    __metadata("design:returntype", Promise)
], PantryController.prototype, "findAll", null);
__decorate([
    (0, common_1.Post)(),
    openapi.ApiResponse({ status: 201, type: require("./dto/pantry-response.dto").PantryItemResponseDto }),
    __param(0, (0, common_1.Param)('householdId')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, create_pantry_item_dto_1.CreatePantryItemDto]),
    __metadata("design:returntype", Promise)
], PantryController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(':id'),
    openapi.ApiResponse({ status: 200, type: require("./dto/pantry-response.dto").PantryItemResponseDto }),
    __param(0, (0, common_1.Param)('householdId')),
    __param(1, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], PantryController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    openapi.ApiResponse({ status: 200, type: require("./dto/pantry-response.dto").PantryItemResponseDto }),
    __param(0, (0, common_1.Param)('householdId')),
    __param(1, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, update_pantry_item_dto_1.UpdatePantryItemDto]),
    __metadata("design:returntype", Promise)
], PantryController.prototype, "update", null);
__decorate([
    (0, common_1.Patch)(':id/status'),
    openapi.ApiResponse({ status: 200, type: require("./dto/pantry-response.dto").PantryItemResponseDto }),
    __param(0, (0, common_1.Param)('householdId')),
    __param(1, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, change_status_dto_1.ChangeStatusDto]),
    __metadata("design:returntype", Promise)
], PantryController.prototype, "changeStatus", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(204),
    openapi.ApiResponse({ status: 204 }),
    __param(0, (0, common_1.Param)('householdId')),
    __param(1, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], PantryController.prototype, "remove", null);
exports.PantryController = PantryController = __decorate([
    (0, common_1.Controller)('households/:householdId/pantry-items'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, household_member_guard_1.HouseholdMemberGuard),
    __metadata("design:paramtypes", [pantry_service_1.PantryService])
], PantryController);
let MyPantryController = class MyPantryController {
    pantry;
    constructor(pantry) {
        this.pantry = pantry;
    }
    findAll(user, query) {
        return this.pantry.findAll({ userId: user.id }, query);
    }
};
exports.MyPantryController = MyPantryController;
__decorate([
    (0, common_1.Get)(),
    openapi.ApiResponse({ status: 200, type: require("./dto/pantry-response.dto").PantryListResponseDto }),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, pantry_query_dto_1.PantryQueryDto]),
    __metadata("design:returntype", Promise)
], MyPantryController.prototype, "findAll", null);
exports.MyPantryController = MyPantryController = __decorate([
    (0, common_1.Controller)('pantry-items'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [pantry_service_1.PantryService])
], MyPantryController);
//# sourceMappingURL=pantry.controller.js.map