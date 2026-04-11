import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Compra, CompraDocument } from './schemas/compra.schema';
import { Producto, ProductoDocument } from '../productos/schemas/producto.schema';

@Injectable()
export class ComprasService {

  constructor(
    @InjectModel(Compra.name)
    private compraModel: Model<CompraDocument>,

    @InjectModel(Producto.name)
    private productoModel: Model<ProductoDocument>,
  ) {}

  // 🧾 CREAR
  async crear(data: any) {

    let total = 0;

    for (const item of data.productos) {

      const producto = await this.productoModel.findById(item.producto);

      if (!producto) {
        throw new Error('Producto no existe');
      }

      if (producto.stock < item.cantidad) {
        throw new Error(`No hay suficiente stock de ${producto.nombre}`);
      }

      total += producto.precio * item.cantidad;

      producto.stock -= item.cantidad;
      await producto.save();
    }

    data.total = total;

    return this.compraModel.create(data);
  }

  // 👑 ADMIN
  async obtenerTodas() {
    return this.compraModel
      .find()
      .populate('cliente', '-password')
      .populate('productos.producto');
  }

  // 👤 USUARIO
  async obtenerPorCliente(clienteId: string) {
    return this.compraModel
      .find({ cliente: clienteId })
      .populate('cliente', '-password')
      .populate('productos.producto');
  }

  // 📊 DASHBOARD
  async dashboard() {

    const compras = await this.compraModel.find();
    console.log(JSON.stringify(compras, null, 2));

    let totalVentas = 0;
    let productosVendidos = 0;

    compras.forEach(compra => {
      totalVentas += compra.total;

      compra.productos.forEach(p => {
        productosVendidos += p.cantidad;
      });
    });

    return {
      totalVentas,
      totalCompras: compras.length,
      productosVendidos,
    };
  }

  // 🔥 TOP PRODUCTOS (VERSIÓN QUE SÍ FUNCIONA)
  async topProductos() {

    const compras = await this.compraModel.find();

    const conteo: any = {};

    for (const compra of compras) {
      for (const item of compra.productos) {

        const producto = await this.productoModel.findById(item.producto);

        if (!producto) continue;

        const nombre = producto.nombre;

        if (!conteo[nombre]) {
          conteo[nombre] = 0;
        }

        conteo[nombre] += item.cantidad;
      }
    }

    return Object.entries(conteo)
      .sort((a: any, b: any) => b[1] - a[1])
      .map(([nombre, cantidad]) => ({
        nombre,
        cantidad,
      }));
  }
}