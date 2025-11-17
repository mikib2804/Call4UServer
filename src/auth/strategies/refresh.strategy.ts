// import { Injectable } from '@nestjs/common';
// import { PassportStrategy } from '@nestjs/passport';
// import { ExtractJwt, Strategy } from 'passport-jwt';

// @Injectable()
// export class RefreshJwtStrategy extends PassportStrategy(
//   Strategy,
//   'refresh-jwt',
// ) {
//   constructor() {
//     super({
//       secretOrKey: process.env.JWT_REFRESH_SECRET,
//       jwtFromRequest: ExtractJwt.fromExtractors([
//         (req) => req.cookies?.refreshToken,
//       ]),
//     });
//   }

//   validate(payload: any) {
//     return payload;
//   }
// }
