import { IsEmail, IsNotEmpty, MinLength, IsOptional } from 'class-validator';

export class CreateClienteDto {

  @IsNotEmpty()
  nombreCompleto: string;

  @IsEmail()
  correo: string;

  @MinLength(6)
  password: string;

  @IsOptional()
  telefono?: string;
}