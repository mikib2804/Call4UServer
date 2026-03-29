import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/users/user.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private users: UsersService,
    private jwt: JwtService,
  ) {}

  async register(body: {
    email: string;
    password: string;
    full_name: string;
    phone: string;
  }) {
    console.log('service body:', body);

    const { email, password, full_name, phone } = body;

    if (!email || !password) {
      throw new Error('Missing required fields');
    }

    const user = await this.users.create({
      email,
      password,
      full_name,
      phone,
    });

    return this.generateToken(user);
  }

  async login(body: { email: string; password: string }) {
    const user = await this.users.findByEmail(body.email);
    if (!user) throw new UnauthorizedException('Invalid credentials');

    const match = await bcrypt.compare(body.password, user.password ?? '');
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
