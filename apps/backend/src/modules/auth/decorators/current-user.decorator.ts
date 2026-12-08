import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { AuthRequest } from '../guards/jwt-auth.guard';

export const CurrentUser = createParamDecorator(
  (_: unknown, context: ExecutionContext) =>
    context.switchToHttp().getRequest<AuthRequest>().user,
);
