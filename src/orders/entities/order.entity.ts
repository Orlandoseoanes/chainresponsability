import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Order extends Document {
  @Prop({ type: Array, required: true })
  items: {
    name: string;
    price: number;
    quantity: number;
    stock: number;
  }[];

  @Prop({ required: false })
  coupon?: string;

  @Prop({ required: true })
  total: number;

  @Prop({ required: false })
  discount?: number;

  @Prop({ required: false })
  shippingCost?: number;

  @Prop({ default: 'pending' })
  status: string;
}

export const OrderSchema = SchemaFactory.createForClass(Order);
