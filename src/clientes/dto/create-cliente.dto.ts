import { IsEmail, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateClienteDto {

  @IsNotEmpty()
  nombreCompleto: string;

  @IsEmail()
  correo: string;

  @IsNotEmpty()
  password: string;

  @IsOptional()
  telefono: string;

  // 🔥 AGREGAR ESTO
  @IsOptional()
  @IsString()
  role: string;
}