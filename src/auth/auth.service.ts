import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { PermissionsService } from 'src/permission/permissions.service';

@Injectable()
export class AuthService {
  constructor(
    private permissionedUsers: PermissionsService,
    private jwt: JwtService,
  ) {}

  async register(body: {
    email: string;
    password: string;
    full_name: string;
    phone: string;
  }) {
    const hashed = await bcrypt.hash(body.password, 10);

    const user = await this.permissionedUsers.create({
      email: body.email,
      phone: body.phone,
      password: hashed,
      full_name: body.full_name,
    });

    return this.generateToken(user);
  }

  async login(body: { email: string; password: string }) {
    const user = await this.permissionedUsers.findByEmail(body.email);
    if (!user) throw new UnauthorizedException('Invalid credentials');

    const match = await bcrypt.compare(body.password, user.password);
    if (!match) throw new UnauthorizedException('Invalid credentials');

    return this.generateToken(user);
  }

  generateToken(user: any) {
    const payload = { sub: user.id, email: user.email };
    return {
      access_token: this.jwt.sign(payload),
      user,
    };
  }
}
