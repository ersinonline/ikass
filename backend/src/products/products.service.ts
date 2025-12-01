import { Injectable, NotFoundException, ForbiddenException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { TenantsService } from '../tenants/tenants.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(
    private prisma: PrismaService,
    private tenantsService: TenantsService,
  ) {}

  async create(userId: string, tenantId: string, createProductDto: CreateProductDto) {
    // Verify user owns the tenant
    await this.tenantsService.findOne(tenantId, userId);

    // Check if slug is unique within tenant
    const existingProduct = await this.prisma.product.findUnique({
      where: {
        tenantId_slug: {
          tenantId,
          slug: createProductDto.slug,
        },
      },
    });

    if (existingProduct) {
      throw new ConflictException('Product slug already exists in this store');
    }

    return this.prisma.product.create({
      data: {
        ...createProductDto,
        tenantId,
      },
      include: {
        category: true,
      },
    });
  }

  async findAll(tenantId: string, isPublic = false) {
    if (isPublic) {
      // Public view - only active products
      return this.prisma.product.findMany({
        where: {
          tenantId,
          isActive: true,
        },
        include: {
          category: true,
        },
        orderBy: {
          createdAt: 'desc',
        },
      });
    }

    // Admin view - all products
    return this.prisma.product.findMany({
      where: { tenantId },
      include: {
        category: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string, tenantId: string, userId?: string) {
    const product = await this.prisma.product.findFirst({
      where: {
        id,
        tenantId,
      },
      include: {
        category: true,
        tenant: true,
      },
    });

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    // If userId is provided, verify ownership
    if (userId && product.tenant.ownerId !== userId) {
      throw new ForbiddenException('You do not have access to this product');
    }

    return product;
  }

  async findBySlug(slug: string, tenantId: string) {
    const product = await this.prisma.product.findUnique({
      where: {
        tenantId_slug: {
          tenantId,
          slug,
        },
      },
      include: {
        category: true,
      },
    });

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return product;
  }

  async update(id: string, userId: string, tenantId: string, updateProductDto: UpdateProductDto) {
    const product = await this.findOne(id, tenantId, userId);

    // Check slug uniqueness if being updated
    if (updateProductDto.slug && updateProductDto.slug !== product.slug) {
      const existingSlug = await this.prisma.product.findUnique({
        where: {
          tenantId_slug: {
            tenantId,
            slug: updateProductDto.slug,
          },
        },
      });

      if (existingSlug) {
        throw new ConflictException('Product slug already exists in this store');
      }
    }

    return this.prisma.product.update({
      where: { id },
      data: updateProductDto,
      include: {
        category: true,
      },
    });
  }

  async remove(id: string, userId: string, tenantId: string) {
    await this.findOne(id, tenantId, userId);

    await this.prisma.product.delete({ where: { id } });
    return { message: 'Product deleted successfully' };
  }

  async updateStock(id: string, userId: string, tenantId: string, stock: number) {
    await this.findOne(id, tenantId, userId);

    return this.prisma.product.update({
      where: { id },
      data: { stock },
    });
  }
}
