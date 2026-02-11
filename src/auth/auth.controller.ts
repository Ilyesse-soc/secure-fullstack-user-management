import { Body, ConflictException, Controller, Inject, Post, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    @Inject(UsersService) private readonly usersService: UsersService,
  ) {}

  @Post('login')
  async login(@Body() body: { email: string; password: string }) {
    const user = await this.usersService.findByUsername(body.email);
    if (!user) throw new UnauthorizedException('Utilisateur non trouvé');
    const valid = await this.authService.validateUser(user, body.password);
    if (!valid) throw new UnauthorizedException('Identifiants invalides');
    return this.authService.login(user);
  }

  @Post('register')
  async register(@Body() body: { email: string; password: string }) {
    const existing = await this.usersService.findByUsername(body.email);
    if (existing) throw new ConflictException('Utilisateur déjà existant');
    const user = await this.usersService.create(body.email, body.password);
    return { id: user.id, email: user.username };
  }
}
