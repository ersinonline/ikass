import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Orders')
@Controller('tenants/:tenantId/orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @ApiOperation({ summary: 'Create order (public - for customers)' })
  create(
    @Param('tenantId') tenantId: string,
    @Body() createOrderDto: CreateOrderDto,
  ) {
    return this.ordersService.create(tenantId, createOrderDto);
  }

  @Get()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get all orders in store (admin)' })
  findAll(
    @Request() req,
    @Param('tenantId') tenantId: string,
  ) {
    return this.ordersService.findAll(req.user.userId, tenantId);
  }

  @Get(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get order by ID (admin)' })
  findOne(
    @Request() req,
    @Param('tenantId') tenantId: string,
    @Param('id') id: string,
  ) {
    return this.ordersService.findOne(id, req.user.userId, tenantId);
  }

  @Patch(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Update order status (admin)' })
  update(
    @Request() req,
    @Param('tenantId') tenantId: string,
    @Param('id') id: string,
    @Body() updateOrderDto: UpdateOrderDto,
  ) {
    return this.ordersService.update(id, req.user.userId, tenantId, updateOrderDto);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Delete order (admin)' })
  remove(
    @Request() req,
    @Param('tenantId') tenantId: string,
    @Param('id') id: string,
  ) {
    return this.ordersService.remove(id, req.user.userId, tenantId);
  }
}
