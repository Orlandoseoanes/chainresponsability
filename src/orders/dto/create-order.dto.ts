import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNumber, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class OrderItemDto {
  @ApiProperty({ example: 'Hamburguesa Clásica', description: 'Nombre del producto' })
  @IsString()
  name: string;

  @ApiProperty({ example: 18000, description: 'Precio unitario del producto' })
  @IsNumber()
  price: number;

  @ApiProperty({ example: 2, description: 'Cantidad solicitada del producto' })
  @IsNumber()
  quantity: number;

  @ApiProperty({ example: 10, description: 'Stock disponible del producto' })
  @IsNumber()
  stock: number;
}

export class CreateOrderDto {
  @ApiProperty({
    type: [OrderItemDto],
    description: 'Lista de productos incluidos en el pedido',
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  items: OrderItemDto[];

  @ApiProperty({ example: 'PROMO10', required: false, description: 'Código de cupón de descuento (opcional)' })
  @IsOptional()
  @IsString()
  coupon?: string;

  @ApiProperty({ example: 34000, description: 'Total del pedido antes de descuentos' })
  @IsNumber()
  total: number;
}
