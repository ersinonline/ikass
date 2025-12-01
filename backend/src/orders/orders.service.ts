import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { TenantsService } from '../tenants/tenants.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';

@Injectable()
export class OrdersService {
  constructor(
    private prisma: PrismaService,
    private tenantsService: TenantsService,
  ) {}

  async create(tenantId: string, createOrderDto: CreateOrderDto) {
    const tenant = await this.tenantsService.findBySlug(tenantId);

    // Check if customer exists or create new one
    let customer = await this.prisma.customer.findUnique({
      where: {
        tenantId_email: {
          tenantId: tenant.id,
          email: createOrderDto.customer.email,
        },
      },
    });

    if (!customer) {
      customer = await this.prisma.customer.create({
        data: {
          ...createOrderDto.customer,
          tenantId: tenant.id,
        },
      });
    }

    // Validate products and calculate totals
    let subtotal = 0;
    const orderItems = [];

    for (const item of createOrderDto.items) {
      const product = await this.prisma.product.findFirst({
        where: {
          id: item.productId,
          tenantId: tenant.id,
        },
      });

      if (!product) {
        throw new NotFoundException(`Product ${item.productId} not found`);
      }

      if (product.stock < item.quantity) {
        throw new BadRequestException(`Insufficient stock for product ${product.name}`);
      }

      const itemTotal = Number(product.price) * item.quantity;
      subtotal += itemTotal;

      orderItems.push({
        productId: product.id,
        quantity: item.quantity,
        price: product.price,
        total: itemTotal,
      });
    }

    const total = subtotal + (createOrderDto.tax || 0) + (createOrderDto.shippingCost || 0);

    // Generate order number
    const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    // Create order with items
    const order = await this.prisma.order.create({
      data: {
        orderNumber,
        tenantId: tenant.id,
        customerId: customer.id,
        subtotal,
        tax: createOrderDto.tax || 0,
        shippingCost: createOrderDto.shippingCost || 0,
        total,
        notes: createOrderDto.notes,
        shippingAddress: createOrderDto.shippingAddress,
        billingAddress: createOrderDto.billingAddress,
        items: {
          create: orderItems,
        },
      },
      include: {
        items: {
          include: {
            product: true,
          },
        },
        customer: true,
      },
    });

    // Update product stock
    for (const item of createOrderDto.items) {
      await this.prisma.product.update({
        where: { id: item.productId },
        data: {
          stock: {
            decrement: item.quantity,
          },
        },
      });
    }

    return order;
  }

  async findAll(userId: string, tenantId: string) {
    await this.tenantsService.findOne(tenantId, userId);

    return this.prisma.order.findMany({
      where: { tenantId },
      include: {
        items: {
          include: {
            product: true,
          },
        },
        customer: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string, userId: string, tenantId: string) {
    await this.tenantsService.findOne(tenantId, userId);

    const order = await this.prisma.order.findFirst({
      where: {
        id,
        tenantId,
      },
      include: {
        items: {
          include: {
            product: true,
          },
        },
        customer: true,
      },
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    return order;
  }

  async update(id: string, userId: string, tenantId: string, updateOrderDto: UpdateOrderDto) {
    await this.findOne(id, userId, tenantId);

    return this.prisma.order.update({
      where: { id },
      data: updateOrderDto,
      include: {
        items: {
          include: {
            product: true,
          },
        },
        customer: true,
      },
    });
  }

  async remove(id: string, userId: string, tenantId: string) {
    await this.findOne(id, userId, tenantId);

    await this.prisma.order.delete({ where: { id } });
    return { message: 'Order deleted successfully' };
  }
}
