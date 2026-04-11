import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { ClientesService } from '../clientes/clientes.service';

@Injectable()
export class AuthService {

  constructor(
    private clientesService: ClientesService,
    private jwtService: JwtService,
  ) {}

  async login(correo: string, password: string) {

    const cliente = await this.clientesService.buscarPorCorreo(correo);

    if (!cliente) {
      throw new UnauthorizedException('Credenciales incorrectas');
    }

    const ok = await bcrypt.compare(password, cliente.password);

    if (!ok) {
      throw new UnauthorizedException('Credenciales incorrectas');
    }

    // 🔥 PAYLOAD CON ROLES
    const payload = {
      sub: cliente._id,
      correo: cliente.correo,
      role: cliente.role, // 👈 AQUÍ YA AGREGADO
    };

    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}