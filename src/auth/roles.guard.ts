import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class RolesGuard implements CanActivate {

  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {

    // 🔥 obtener roles requeridos del endpoint
    const requiredRoles = this.reflector.getAllAndOverride<string[]>('roles', [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredRoles) {
      return true; // si no hay roles, deja pasar
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user;

    // 🔥 DEBUG (DEBE IR AQUÍ ARRIBA DEL RETURN)
    console.log('USER EN GUARD:', user);

    if (!user) return false;

    return requiredRoles.includes(user.role);
  }
}