import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { ApiOperation, ApiBody } from '@nestjs/swagger';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @ApiOperation({ summary: 'Procesar un pedido usando el patrón Cadena de Responsabilidad' })
  @ApiBody({ type: CreateOrderDto })
  async create(@Body() dto: CreateOrderDto) {
    return this.ordersService.processOrder(dto);
  }
}
