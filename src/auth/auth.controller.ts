// import { Controller, Post, Body, Res, Req, UseGuards } from '@nestjs/common';
// import type { Response, Request } from 'express';
// import { AuthService } from './auth.service';
// import { LoginDto } from './dto/login.dto';
// import { RegisterDto } from './dto/register.dto';
// import { RefreshAuthGuard } from './guards/refresh.guard';

// @Controller('auth')
// export class AuthController {
//   constructor(private auth: AuthService) {}

//   @Post('register')
//   async register(@Body() dto: RegisterDto, @Res() res: Response) {
//     const user = await this.auth.register(dto);
//     return res.json(user);
//   }

//   @Post('login')
//   async login(@Body() dto: LoginDto, @Res() res: Response) {
//     const tokens = await this.auth.login(dto);

//     res.cookie('refreshToken', tokens.refreshToken, {
//       httpOnly: true,
//       sameSite: 'strict',
//       secure: true,
//       path: '/auth/refresh',
//     });

//     return res.json({
//       accessToken: tokens.accessToken,
//     });
//   }

//   @UseGuards(RefreshAuthGuard)
//   @Post('refresh')
//   async refresh(@Req() req: Request, @Res() res: Response) {
//     const user = req.user as any;
//     const refreshToken = req.cookies['refreshToken'];

//     const tokens = await this.auth.refresh(user.sub, refreshToken);

//     res.cookie('refreshToken', tokens.refreshToken, {
//       httpOnly: true,
//       sameSite: 'strict',
//       secure: true,
//       path: '/auth/refresh',
//     });

//     return res.json({
//       accessToken: tokens.accessToken,
//     });
//   }
// }
