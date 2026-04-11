import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type CompraDocument = Compra & Document;

@Schema({ timestamps: true })
export class Compra {

  @Prop({ type: Types.ObjectId, ref: 'Cliente', required: true })
  cliente: Types.ObjectId;

  @Prop([
    {
      producto: { type: Types.ObjectId, ref: 'Producto' },
      cantidad: Number
    }
  ])
  productos: {
    producto: Types.ObjectId;
    cantidad: number;
  }[];

  @Prop({ required: true })
  total: number;
}

export const CompraSchema = SchemaFactory.createForClass(Compra);