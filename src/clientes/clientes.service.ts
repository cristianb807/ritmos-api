import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import bcrypt from 'bcrypt';

import { Cliente, ClienteDocument } from './schemas/cliente.schema';
import { CreateClienteDto } from './dto/create-cliente.dto';

@Injectable()
export class ClientesService {

  constructor(
    @InjectModel(Cliente.name)
    private clienteModel: Model<ClienteDocument>,
  ) {}

  async crear(data: CreateClienteDto) {

    // 🔐 Encriptar contraseña antes de guardar
    const hashedPassword = await bcrypt.hash(data.password, 10);

    const nuevoCliente = new this.clienteModel({
      ...data,
      password: hashedPassword,
    });

    return nuevoCliente.save();
  }

  async obtenerTodos() {
    return this.clienteModel.find().select('-password');
  }
async buscarPorCorreo(correo: string) {
  return this.clienteModel.findOne({ correo });
}
}