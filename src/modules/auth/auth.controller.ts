import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}

  // simple login for demo: accepts role and id
  @Post('login')
  async login(@Body() body: { id: string, role: string }) {
    const token = await this.auth.signPayload({ sub: body.id, role: body.role });
    return { accessToken: token };
  }
}
