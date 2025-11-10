// src/orders/pipeline/apply-discount.handler.ts
import { OrderHandler } from './order-handler';

export class ApplyDiscountHandler extends OrderHandler {
  async handle(order: any): Promise<void> {
    console.log('🎟️ Aplicando descuentos...');
    if (order.coupon === 'PROMO10') {
      order.discount = order.total * 0.1;
      order.total -= order.discount;
      console.log(`✅ Descuento aplicado: -${order.discount} COP`);
    } else {
      console.log('ℹ️ No hay descuentos aplicables.');
    }
    await super.handle(order);
  }
}
