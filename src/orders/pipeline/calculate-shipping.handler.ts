// src/orders/pipeline/calculate-shipping.handler.ts
import { OrderHandler } from './order-handler';

export class CalculateShippingHandler extends OrderHandler {
  async handle(order: any): Promise<void> {
    console.log('🚚 Calculando costos de envío...');
    const baseShipping = 5000;
    order.shippingCost = order.items.length > 3 ? baseShipping * 1.5 : baseShipping;
    console.log(`✅ Envío calculado: ${order.shippingCost} COP`);
    await super.handle(order);
  }
}
