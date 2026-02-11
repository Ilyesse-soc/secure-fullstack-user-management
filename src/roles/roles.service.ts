import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Role } from './role.entity';

@Injectable()
export class RolesService {
  constructor(
    @InjectRepository(Role) private rolesRepo: Repository<Role>,
  ) {}

  async create(name: string): Promise<Role> {
    const role = new Role();
    role.name = name;
    return this.rolesRepo.save(role);
  }

  async findByName(name: string): Promise<Role | undefined> {
    return this.rolesRepo.findOne({ where: { name } });
  }
}
