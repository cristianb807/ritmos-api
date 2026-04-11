import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ClienteDocument = Cliente & Document;

@Schema({ timestamps: true })
export class Cliente {

  @Prop({ required: true })
  nombreCompleto: string;

  @Prop({ required: true, unique: true })
  correo: string;

  @Prop({ required: true })
  password: string;

  @Prop()
  telefono: string;

  // 🔥 NUEVO: ROLES
  @Prop({ enum: ['admin', 'cliente'], default: 'cliente' })
  role: string;
}

export const ClienteSchema = SchemaFactory.createForClass(Cliente);