import { Controller, Post, Get, Delete, Body, Req, UseGuards, Param } from '@nestjs/common';
import { CarritoService } from './carrito.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateCarritoDto } from './dto/create-carrito.dto';

@Controller('carrito')
export class CarritoController {

  constructor(private carritoService: CarritoService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  crear(@Body() body: CreateCarritoDto, @Req() req) {
    return this.carritoService.crear(req.user.userId, body);
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  obtener(@Req() req) {
    return this.carritoService.obtenerPorCliente(req.user.userId);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  eliminar(@Param('id') id: string) {
    return this.carritoService.eliminar(id);
  }
  @UseGuards(JwtAuthGuard)
@Post('checkout')
checkout(@Req() req) {
  return this.carritoService.checkout(req.user.userId);
}
}