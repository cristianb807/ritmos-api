import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
// Importante para la resolución de nombres en Node.js
import * as dns from 'node:dns';

async function bootstrap() {
  // Forzamos a que prefiera IPv4 (evita problemas con localhost)
  dns.setDefaultResultOrder('ipv4first');

  const app = await NestFactory.create(AppModule);

  // Configuración de validaciones globales
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Arrancamos en el puerto 3000
  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  
  console.log('---');
  console.log(`🚀 RITMOS API arrancada con éxito`);
  console.log(`📍 URL: http://localhost:${port}`);
  console.log('---');
}
bootstrap();