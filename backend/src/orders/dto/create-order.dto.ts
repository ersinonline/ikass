import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsNotEmpty,
  IsString,
  IsNumber,
  IsOptional,
  IsArray,
  ValidateNested,
  Min,
  IsEmail,
} from 'class-validator';

class CustomerDto {
  @ApiProperty({ example: 'customer@example.com' })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({ example: 'Ali' })
  @IsString()
  @IsNotEmpty()
  firstName: string;

  @ApiProperty({ example: 'Veli' })
  @IsString()
  @IsNotEmpty()
  lastName: string;

  @ApiProperty({ example: '+905551234567', required: false })
  @IsString()
  @IsOptional()
  phone?: string;

  @ApiProperty({ example: 'Atatürk Cad. No:123', required: false })
  @IsString()
  @IsOptional()
  address?: string;

  @ApiProperty({ example: 'Istanbul', required: false })
  @IsString()
  @IsOptional()
  city?: string;

  @ApiProperty({ example: 'Turkey', required: false })
  @IsString()
  @IsOptional()
  country?: string;

  @ApiProperty({ example: '34000', required: false })
  @IsString()
  @IsOptional()
  zipCode?: string;
}

class OrderItemDto {
  @ApiProperty({ example: 'product-uuid' })
  @IsString()
  @IsNotEmpty()
  productId: string;

  @ApiProperty({ example: 2 })
  @IsNumber()
  @Min(1)
  quantity: number;
}

export class CreateOrderDto {
  @ApiProperty({ type: CustomerDto })
  @ValidateNested()
  @Type(() => CustomerDto)
  customer: CustomerDto;

  @ApiProperty({ type: [OrderItemDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  items: OrderItemDto[];

  @ApiProperty({ example: 5.99, required: false })
  @IsNumber()
  @IsOptional()
  @Min(0)
  tax?: number;

  @ApiProperty({ example: 9.99, required: false })
  @IsNumber()
  @IsOptional()
  @Min(0)
  shippingCost?: number;

  @ApiProperty({ example: 'Atatürk Cad. No:123, Istanbul', required: false })
  @IsString()
  @IsOptional()
  shippingAddress?: string;

  @ApiProperty({ example: 'Atatürk Cad. No:123, Istanbul', required: false })
  @IsString()
  @IsOptional()
  billingAddress?: string;

  @ApiProperty({ example: 'Please deliver between 9am-5pm', required: false })
  @IsString()
  @IsOptional()
  notes?: string;
}
