import { Controller, Post, Get, Body, UseGuards, Req } from '@nestjs/common';
import { ComprasService } from './compras.service';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';


import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('compras')
export class ComprasController {

  constructor(private comprasService: ComprasService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  crear(@Body() body, @Req() req) {

    // 🔥 DEBUG IMPORTANTE
    console.log('HEADERS:', req.headers);
    console.log('USER:', req.user);

    if (!req.user) {
      throw new Error('❌ No hay usuario en req.user (token no válido o no enviado)');
    }

    body.cliente = req.user.userId; // 🔥 del token

    return this.comprasService.crear(body);
  }

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
@Get()
obtenerTodas() {
  return this.comprasService.obtenerTodas();
}

@UseGuards(JwtAuthGuard)
@Get('mias')
misCompras(@Req() req) {
  return this.comprasService.obtenerPorCliente(req.user.userId); 

}


@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
@Get('dashboard')
dashboard() {
  return this.comprasService.dashboard();
}

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
@Get('top-productos')
topProductos() {
  return this.comprasService.topProductos();
}


}