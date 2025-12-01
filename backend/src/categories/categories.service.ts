import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { TenantsService } from '../tenants/tenants.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoriesService {
  constructor(
    private prisma: PrismaService,
    private tenantsService: TenantsService,
  ) {}

  async create(userId: string, tenantId: string, createCategoryDto: CreateCategoryDto) {
    await this.tenantsService.findOne(tenantId, userId);

    const existingCategory = await this.prisma.category.findUnique({
      where: {
        tenantId_slug: {
          tenantId,
          slug: createCategoryDto.slug,
        },
      },
    });

    if (existingCategory) {
      throw new ConflictException('Category slug already exists in this store');
    }

    return this.prisma.category.create({
      data: {
        ...createCategoryDto,
        tenantId,
      },
      include: {
        parent: true,
        children: true,
      },
    });
  }

  async findAll(tenantId: string) {
    return this.prisma.category.findMany({
      where: { tenantId },
      include: {
        parent: true,
        children: true,
        _count: {
          select: {
            products: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string, tenantId: string) {
    const category = await this.prisma.category.findFirst({
      where: {
        id,
        tenantId,
      },
      include: {
        parent: true,
        children: true,
        products: true,
      },
    });

    if (!category) {
      throw new NotFoundException('Category not found');
    }

    return category;
  }

  async update(id: string, userId: string, tenantId: string, updateCategoryDto: UpdateCategoryDto) {
    await this.tenantsService.findOne(tenantId, userId);
    const category = await this.findOne(id, tenantId);

    if (updateCategoryDto.slug && updateCategoryDto.slug !== category.slug) {
      const existingSlug = await this.prisma.category.findUnique({
        where: {
          tenantId_slug: {
            tenantId,
            slug: updateCategoryDto.slug,
          },
        },
      });

      if (existingSlug) {
        throw new ConflictException('Category slug already exists in this store');
      }
    }

    return this.prisma.category.update({
      where: { id },
      data: updateCategoryDto,
      include: {
        parent: true,
        children: true,
      },
    });
  }

  async remove(id: string, userId: string, tenantId: string) {
    await this.tenantsService.findOne(tenantId, userId);
    await this.findOne(id, tenantId);

    await this.prisma.category.delete({ where: { id } });
    return { message: 'Category deleted successfully' };
  }
}
