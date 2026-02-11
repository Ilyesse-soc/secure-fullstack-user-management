import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { hashPassword } from '../auth/hash.util';
import { Role } from '../roles/role.entity';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private usersRepo: Repository<User>,
    @InjectRepository(Role) private rolesRepo: Repository<Role>,
  ) {}

  async create(username: string, password: string, roles: string[] = ['user']): Promise<User> {
    const user = new User();
    user.username = username;
    user.password = await hashPassword(password);
    user.roles = await this.rolesRepo.findByIds(roles);
    return this.usersRepo.save(user);
  }

  async findByUsername(username: string): Promise<User | undefined> {
    return this.usersRepo.findOne({ where: { username }, relations: ['roles'] });
  }
}
