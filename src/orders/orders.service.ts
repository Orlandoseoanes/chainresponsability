import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateOrderDto } from './dto/create-order.dto';
import { ValidateStockHandler } from './pipeline/validate-stock.handler';
import { CalculateShippingHandler } from './pipeline/calculate-shipping.handler';
import { ApplyDiscountHandler } from './pipeline/apply-discount.handler';
import { SaveOrderHandler } from './pipeline/save-order.handler';
import { Order } from './entities/order.entity';

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(Order.name)
    private readonly orderModel: Model<Order>, // ✅ Se inyecta aquí
  ) {}

  async processOrder(order: CreateOrderDto) {
    // 🔗 Construir la cadena
    const validateStock = new ValidateStockHandler();
    const calculateShipping = new CalculateShippingHandler();
    const applyDiscount = new ApplyDiscountHandler();
    const saveOrder = new SaveOrderHandler(this.orderModel); // ✅ Se pasa el modelo aquí

    validateStock
      .setNext(calculateShipping)
      .setNext(applyDiscount)
      .setNext(saveOrder);

    // 🔹 Ejecutar la cadena
    await validateStock.handle(order);

    return { message: '✅ Pedido procesado y guardado correctamente', order };
  }
}

