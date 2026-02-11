import { CanActivate, ExecutionContext, ForbiddenException, Injectable, Logger } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class RolesGuard implements CanActivate {
	private readonly logger = new Logger(RolesGuard.name);
	constructor(private reflector: Reflector) {}

	canActivate(context: ExecutionContext): boolean {
		const requiredRoles = this.reflector.get<string[]>('roles', context.getHandler());
		if (!requiredRoles) return true;
		const { user } = context.switchToHttp().getRequest();
		if (!user || !user.roles) {
			this.logger.warn('Accès refusé: utilisateur non authentifié');
			throw new ForbiddenException('Accès refusé');
		}
		const hasRole = user.roles.some((role: string) => requiredRoles.includes(role));
		if (!hasRole) {
			this.logger.warn(`Accès refusé: rôle manquant (${requiredRoles})`);
			throw new ForbiddenException('Accès refusé');
		}
		this.logger.log(`Accès autorisé: ${user.username} (${user.roles})`);
		return true;
	}
}
