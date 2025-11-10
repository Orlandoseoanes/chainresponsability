// src/orders/pipeline/order-handler.ts
export abstract class OrderHandler {
  private nextHandler?: OrderHandler;

  setNext(handler: OrderHandler): OrderHandler {
    this.nextHandler = handler;
    return handler;
  }

  async handle(order: any): Promise<void> {
    if (this.nextHandler) {
      await this.nextHandler.handle(order);
    }
  }
}
