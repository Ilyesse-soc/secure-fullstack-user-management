import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { hashPassword } from '../auth/hash.util';
import { Role } from '../roles/role.entity';
import { User } from './user.entity';
import { UserActivity } from './user_activity.entity';

@Injectable()
export class UsersService {
	private readonly logger = new Logger(UsersService.name);
	constructor(
		@InjectRepository(User) private usersRepo: Repository<User>,
		@InjectRepository(Role) private rolesRepo: Repository<Role>,
		@InjectRepository(UserActivity) private activityRepo: Repository<UserActivity>,
	) {
		this.seedAdmin();
	}

	async seedAdmin() {
		const adminRole = await this.rolesRepo.findOne({ where: { name: 'admin' } });
		if (!adminRole) {
			const role = this.rolesRepo.create({ name: 'admin' });
			await this.rolesRepo.save(role);
			this.logger.log('Role admin créé');
		}
		const adminUser = await this.usersRepo.findOne({ where: { username: 'admin' } });
		if (!adminUser) {
			const role = await this.rolesRepo.findOne({ where: { name: 'admin' } });
			const user = this.usersRepo.create({
				username: 'admin',
				password: await hashPassword('admin123'),
				roles: [role],
			});
			await this.usersRepo.save(user);
			this.logger.log('Utilisateur admin créé');
		}
	}

	async create(username: string, password: string, roles = ['user']) {
		this.logger.log(`Création utilisateur: ${username}`);
		const user = new User();
		user.username = username;
		user.password = await hashPassword(password);
		user.roles = await this.rolesRepo.findByIds(roles);
		const saved = await this.usersRepo.save(user);
		await this.activityRepo.save({ user: saved, action: 'register' });
		this.logger.log(`Utilisateur créé: ${saved.username}`);
		return saved;
	}

	async findByUsername(username: string) {
		this.logger.log(`Recherche utilisateur: ${username}`);
		const user = (await this.usersRepo.findOne({ where: { username }, relations: ['roles'] })) ?? undefined;
		if (user) await this.activityRepo.save({ user, action: 'login' });
		return user;
	}
}
