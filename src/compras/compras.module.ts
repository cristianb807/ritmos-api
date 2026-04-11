import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { ComprasController } from './compras.controller';
import { ComprasService } from './compras.service';
import { Compra, CompraSchema } from './schemas/compra.schema';

// 👇 IMPORTA PRODUCTO
import { Producto, ProductoSchema } from '../productos/schemas/producto.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Compra.name, schema: CompraSchema },
      { name: Producto.name, schema: ProductoSchema }, // 🔥 ESTA LÍNEA FALTABA
    ])
  ],
  controllers: [ComprasController],
  providers: [ComprasService],
})
export class ComprasModule {}