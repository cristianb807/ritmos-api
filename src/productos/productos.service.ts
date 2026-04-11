import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Producto, ProductoDocument } from './schemas/producto.schema';

@Injectable()
export class ProductosService {

  constructor(
    @InjectModel(Producto.name)
    private productoModel: Model<ProductoDocument>,
  ) {}

  async crear(data: any) {
    return this.productoModel.create(data);
  }

  async obtenerTodos() {
    return this.productoModel.find();
  }

  async actualizar(id: string, data: any) {
  return this.productoModel.findByIdAndUpdate(id, data, {
    new: true, // 🔥 devuelve actualizado
  });
}

// ❌ ELIMINAR
async eliminar(id: string) {
  return this.productoModel.findByIdAndDelete(id);
}
}