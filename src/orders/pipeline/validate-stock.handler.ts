// src/orders/pipeline/validate-stock.handler.ts
import { BadRequestException } from '@nestjs/common';
import { OrderHandler } from './order-handler';

export class ValidateStockHandler extends OrderHandler {
  async handle(order: any): Promise<void> {
    console.log('🔎 Validando stock de los productos...');
    for (const item of order.items) {
      if (item.quantity > item.stock) {
        throw new BadRequestException(`❌ No hay suficiente stock para ${item.name}`);
      }
    }
    console.log('✅ Stock validado');
    await super.handle(order);
  }
}
