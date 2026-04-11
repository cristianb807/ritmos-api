import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type CarritoDocument = Carrito & Document;

@Schema({ timestamps: true })
export class Carrito {

  @Prop({ type: Types.ObjectId, ref: 'Cliente', required: true })
  cliente: Types.ObjectId;

  @Prop([
    {
      producto: { type: Types.ObjectId, ref: 'Producto', required: true },
      cantidad: { type: Number, required: true },
    },
  ])
  productos: {
    producto: Types.ObjectId;
    cantidad: number;
  }[];

  @Prop({ default: 0 })
  total: number;
}

export const CarritoSchema = SchemaFactory.createForClass(Carrito);