// import {
//   Injectable,
//   UnauthorizedException,
//   BadRequestException,
// } from '@nestjs/common';
// import * as bcrypt from 'bcrypt';
// import { JwtService } from '@nestjs/jwt';
// import { UsersService } from '../users/users.service';
// import { LoginDto } from './dto/login.dto';
// import { RegisterDto } from './dto/register.dto';
// import { Tokens } from './types/tokens.type';

// @Injectable()
// export class AuthService {
//   constructor(
//     private users: UsersService,
//     private jwt: JwtService,
//   ) {}

//   async register(dto: RegisterDto) {
//     const exists = await this.users.findByEmail(dto.email);
//     if (exists) throw new BadRequestException('Email already exists');

//     const hashed = await bcrypt.hash(dto.password, 10);

//     return this.users.create({
//       email: dto.email,
//       password: hashed,
//     });
//   }

//   async login(dto: LoginDto): Promise<Tokens> {
//     const user = await this.users.findByEmail(dto.email);
//     if (!user) throw new UnauthorizedException('Invalid credentials');

//     const match = await bcrypt.compare(dto.password, user.password);
//     if (!match) throw new UnauthorizedException('Invalid credentials');

//     return this.issueTokens(user.id, user.email);
//   }

//   async refresh(userId: number, refreshToken: string): Promise<Tokens> {
//     const user = await this.users.findById(userId);
//     if (!user || !user.refreshToken) throw new UnauthorizedException();

//     const match = await bcrypt.compare(refreshToken, user.refreshToken);
//     if (!match) throw new UnauthorizedException();

//     return this.issueTokens(user.id, user.email);
//   }

//   private async issueTokens(userId: number, email: string): Promise<Tokens> {
//     const payload = { sub: userId, email };

//     const accessToken = await this.jwt.signAsync(payload, {
//       secret: process.env.JWT_SECRET,
//       expiresIn: '15m',
//     });

//     const refreshToken = await this.jwt.signAsync(payload, {
//       secret: process.env.JWT_REFRESH_SECRET,
//       expiresIn: '7d',
//     });

//     // Save hashed refresh token in DB
//     const hashed = await bcrypt.hash(refreshToken, 10);
//     await this.users.updateRefreshToken(userId, hashed);

//     return { accessToken, refreshToken };
//   }
// }
