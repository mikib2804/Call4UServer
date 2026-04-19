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
    fullName: string;
    phone: string;
  }) {
    console.log('service body:', body);

    const { fullName, email, password, phone } = body;
    console.log('service body:', email, password, fullName, phone);
    if (!email || !password) {
      throw new Error('Missing required fields');
    }

    try {
      const user = await this.users.create({
        email,
        password,
        full_name: fullName,
        phone,
      });
      console.log('user', user);

      return { status: 200, ...this.generateToken(user) };
    } catch (error) {
      return { status: 500, message: error.message };
    }
  }

  async login(body: { email: string; password: string }) {
    const user = await this.users.findByEmail(body.email);
    if (!user) throw new UnauthorizedException('Invalid credentials');

    const match = await bcrypt.compare(body.password, user.password ?? '');
    if (!match) throw new UnauthorizedException('Invalid credentials');

    return this.generateToken(user);
  }

  generateToken(user: any) {
    const payload = { sub: user.user_id, email: user.email };
    return {
      access_token: this.jwt.sign(payload),
      user,
    };
  }
}
