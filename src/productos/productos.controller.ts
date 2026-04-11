import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Patch, 
  Delete, 
  Param, 
  UseGuards 
} from '@nestjs/common';

import { ProductosService } from './productos.service';

import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('productos')
export class ProductosController {
  constructor(private readonly productosService: ProductosService) {}

  // 🔐 SOLO ADMIN PUEDE CREAR PRODUCTOS
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Post()
  crear(@Body() body: any) {
    return this.productosService.crear(body);
  }

  // 👀 TODOS PUEDEN VER PRODUCTOS
  @Get()
  obtenerTodos() {
    return this.productosService.obtenerTodos();
  }

  // ✏️ EDITAR PRODUCTO (ADMIN)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Patch(':id')
  actualizar(@Param('id') id: string, @Body() body: any) {
    return this.productosService.actualizar(id, body);
  }

  // ❌ ELIMINAR PRODUCTO (ADMIN)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Delete(':id')
  eliminar(@Param('id') id: string) {
    return this.productosService.eliminar(id);
  }
}