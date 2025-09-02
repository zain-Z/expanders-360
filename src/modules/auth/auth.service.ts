import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

export type Role = 'client' | 'admin';

@Injectable()
export class AuthService {
  constructor(private jwt: JwtService) {}

  async signPayload(payload: any) {
    return this.jwt.signAsync(payload);
  }

  verify(token: string) {
    return this.jwt.verifyAsync(token);
  }
}
