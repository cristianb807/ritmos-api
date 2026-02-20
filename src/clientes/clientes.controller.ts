import { Controller, Get, Post, Body } from '@nestjs/common';
import { ClientesService } from './clientes.service';
import { CreateClienteDto } from './dto/create-cliente.dto';

@Controller('clientes')
export class ClientesController {

  constructor(private readonly clientesService: ClientesService) {}

  @Post()
  crear(@Body() body: CreateClienteDto) {
    return this.clientesService.crear(body);
  }

  @Get()
  obtenerTodos() {
    return this.clientesService.obtenerTodos();
  }

}