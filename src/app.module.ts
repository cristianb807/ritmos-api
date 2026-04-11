import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ClientesModule } from './clientes/clientes.module';
import { ProductosModule } from './productos/productos.module';
import { ComprasModule } from './compras/compras.module';
import { AuthModule } from './auth/auth.module';
import { CarritoModule } from './carrito/carrito.module';

@Module({
  imports: [
    // Conexión a tu propia PC (sin contraseñas, sin firewalls, sin rollos)
    MongooseModule.forRoot('mongodb://127.0.0.1:27017/ritmosdb'),
    ClientesModule,
    ProductosModule,
    ComprasModule,
    AuthModule,
    CarritoModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}