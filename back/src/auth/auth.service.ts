import { Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { User } from '../users/user.entity';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
	private readonly logger = new Logger(AuthService.name);
	constructor(
		private usersService: UsersService,
		private jwtService: JwtService,
	) {}

	async validateUser(username: string, pass: string): Promise<User | null> {
		const user = await this.usersService.findByUsername(username);
		if (user && user.password === pass) {
			this.logger.log(`Utilisateur validé: ${username}`);
			return user;
		}
		this.logger.warn(`Échec validation utilisateur: ${username}`);
		return null;
	}

	async login(user: User) {
		const payload = { username: user.username, sub: user.id, roles: user.roles.map(r => r.name) };
		const accessToken = this.jwtService.sign(payload, { expiresIn: '15m' });
		const refreshToken = this.jwtService.sign(payload, { expiresIn: '7d' });
		this.logger.log(`JWT généré pour: ${user.username}`);
		return {
			access_token: accessToken,
			refresh_token: refreshToken,
		};
	}

	async refresh(token: string) {
		try {
			const payload = this.jwtService.verify(token);
			const user = await this.usersService.findByUsername(payload.username);
			if (!user) throw new UnauthorizedException();
			return this.login(user);
		} catch (e) {
			this.logger.warn('Échec refresh token');
			throw new UnauthorizedException();
		}
	}
}
