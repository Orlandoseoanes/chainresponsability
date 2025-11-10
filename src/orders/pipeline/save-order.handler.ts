import { OrderHandler } from './order-handler';
import { Model } from 'mongoose';
import { Order } from '../entities/order.entity';

export class SaveOrderHandler extends OrderHandler {
  constructor(private readonly orderModel: Model<Order>) {
    super();
  }

  async handle(order: any): Promise<void> {
    console.log('🟢 Entrando a SaveOrderHandler...');
    console.log('📦 Modelo disponible:', !!this.orderModel);

    try {
      const savedOrder = new this.orderModel(order);
      const result = await savedOrder.save();
      console.log('✅ Pedido guardado en MongoDB:', result._id);
    } catch (error) {
      console.error('❌ Error al guardar el pedido:', error.message);
    }

    await super.handle(order);
  }
}
