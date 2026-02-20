import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ClientesModule } from './clientes/clientes.module';

@Module({
  imports: [
    MongooseModule.forRoot(
  'mongodb+srv://crisca807_db_user:1034777256Millos%40@ritmos.x6r0tsh.mongodb.net/ritmosdb?retryWrites=true&w=majority'),
    ClientesModule,
  ],
})
export class AppModule {}