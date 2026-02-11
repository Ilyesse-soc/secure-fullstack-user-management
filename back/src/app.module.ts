import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { Role } from './roles/role.entity';
import { RolesModule } from './roles/roles.module';
import { RefreshToken } from './users/refresh_token.entity';
import { User } from './users/user.entity';
import { UserActivity } from './users/user_activity.entity';
import { UsersModule } from './users/users.module';

@Module({
	imports: [
		ConfigModule.forRoot({ isGlobal: true }),
		TypeOrmModule.forRoot({
			type: 'mysql',
			host: process.env.DB_HOST,
			port: parseInt(process.env.DB_PORT, 10),
			username: process.env.DB_USER,
			password: process.env.DB_PASS,
			database: process.env.DB_NAME,
	entities: [User, Role, UserActivity, RefreshToken],
			synchronize: false,
			logging: true,
		}),
		AuthModule,
		UsersModule,
		RolesModule,
	],
})
export class AppModule {}
