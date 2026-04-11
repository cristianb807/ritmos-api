import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {

  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: 'secreto_super_seguro', // 🔥 mismo que en JwtModule
    });
  }

  async validate(payload: any) {
    // esto se mete en req.user
    return {
      userId: payload.sub,
      correo: payload.correo,
      role: payload.role,
    };
  }
}