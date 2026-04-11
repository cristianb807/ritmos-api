import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { CarritoController } from './carrito.controller';
import { CarritoService } from './carrito.service';

import { Carrito, CarritoSchema } from './schemas/carrito.schema';
import { Producto, ProductoSchema } from '../productos/schemas/producto.schema';
import { Compra, CompraSchema } from '../compras/schemas/compra.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Carrito.name, schema: CarritoSchema },
      { name: Producto.name, schema: ProductoSchema }, 
     { name: Compra.name, schema: CompraSchema },  // 🔥 IMPORTANTE
    ]),
  ],
  controllers: [CarritoController],
  providers: [CarritoService],
})
export class CarritoModule {}