import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';

import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { ClientesModule } from '../clientes/clientes.module';
import { JwtStrategy } from './jwt.strategy';
import {  RolesGuard} from './roles.guard';

@Module({
  imports: [
    ClientesModule,
    PassportModule,
    JwtModule.register({
      secret: 'secreto_super_seguro',
      signOptions: { expiresIn: '1d' },
    }),
  ],
  controllers: [AuthController],
providers: [AuthService, JwtStrategy, RolesGuard], // 🔥 IMPORTANTE
})
export class AuthModule {}