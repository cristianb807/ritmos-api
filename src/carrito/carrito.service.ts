import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Carrito, CarritoDocument } from './schemas/carrito.schema';
import { Producto, ProductoDocument } from '../productos/schemas/producto.schema';
import { Compra, CompraDocument } from '../compras/schemas/compra.schema'; // 🔥 IMPORTANTE

@Injectable()
export class CarritoService {

  constructor(
    @InjectModel(Carrito.name)
    private carritoModel: Model<CarritoDocument>,

    @InjectModel(Producto.name)
    private productoModel: Model<ProductoDocument>,

    @InjectModel(Compra.name) // 🔥 FALTABA ESTO
    private compraModel: Model<CompraDocument>,
  ) {}

  // 🛒 CREAR CARRITO
  async crear(clienteId: string, data: any) {

    let total = 0;

    for (const item of data.productos) {

      const producto = await this.productoModel.findById(item.producto);

      if (!producto) {
        throw new Error('Producto no existe');
      }

      if (producto.stock < item.cantidad) {
        throw new Error(`Sin stock de ${producto.nombre}`);
      }

      total += producto.precio * item.cantidad;
    }

    const carrito = new this.carritoModel({
      cliente: clienteId,
      productos: data.productos,
      total,
    });

    return carrito.save();
  }

  // 👀 VER CARRITO
  async obtenerPorCliente(clienteId: string) {
    return this.carritoModel
      .find({ cliente: clienteId })
      .populate('productos.producto');
  }

  // ❌ ELIMINAR
  async eliminar(id: string) {
    return this.carritoModel.findByIdAndDelete(id);
  }

  // 🔥 CHECKOUT (LO NUEVO)
  async checkout(clienteId: string) {

    const carrito = await this.carritoModel.findOne({ cliente: clienteId });

    if (!carrito) {
      throw new Error('No hay carrito');
    }

    let total = 0;

    for (const item of carrito.productos) {

      const producto = await this.productoModel.findById(item.producto);

      if (!producto) throw new Error('Producto no existe');

      if (producto.stock < item.cantidad) {
        throw new Error(`Sin stock de ${producto.nombre}`);
      }

      total += producto.precio * item.cantidad;

      // 📉 descontar stock REAL
      producto.stock -= item.cantidad;
      await producto.save();
    }

    // 🧾 crear compra
    const compra = await this.compraModel.create({
      cliente: clienteId,
      productos: carrito.productos,
      total,
    });

    // 🗑️ vaciar carrito
    await this.carritoModel.deleteMany({ cliente: clienteId });

    return compra;
  }
}