import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { ROLES_KEY } from '../../common/decorators/roles.decorator';
import { Role } from '../../common/enums/roles.enum';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const routeRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    const request = context.switchToHttp().getRequest();
    const user = request.userPayload;

    if (!user || user.roles.length == 0)
      throw new ForbiddenException('Usuario no autenticado');

    const userRole = user.roles;

    const hasRole = () =>
      routeRoles.some((role) => {
        return userRole.includes(role);
      });

    const valid = hasRole();

    if (!valid)
      throw new ForbiddenException(
        'usuario sin permisos par acceder a esta ruta',
      );
    return true;
  }
}
