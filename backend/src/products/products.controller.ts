import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { UpdateStockDto } from './dto/update-stock.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Products')
@Controller('tenants/:tenantId/products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Create product in store' })
  create(
    @Request() req,
    @Param('tenantId') tenantId: string,
    @Body() createProductDto: CreateProductDto,
  ) {
    return this.productsService.create(req.user.userId, tenantId, createProductDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all products in store' })
  @ApiQuery({ name: 'public', required: false, type: Boolean })
  findAll(
    @Param('tenantId') tenantId: string,
    @Query('public') isPublic?: string,
  ) {
    return this.productsService.findAll(tenantId, isPublic === 'true');
  }

  @Get('slug/:slug')
  @ApiOperation({ summary: 'Get product by slug (public)' })
  findBySlug(
    @Param('tenantId') tenantId: string,
    @Param('slug') slug: string,
  ) {
    return this.productsService.findBySlug(slug, tenantId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get product by ID' })
  findOne(
    @Param('tenantId') tenantId: string,
    @Param('id') id: string,
  ) {
    return this.productsService.findOne(id, tenantId);
  }

  @Patch(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Update product' })
  update(
    @Request() req,
    @Param('tenantId') tenantId: string,
    @Param('id') id: string,
    @Body() updateProductDto: UpdateProductDto,
  ) {
    return this.productsService.update(id, req.user.userId, tenantId, updateProductDto);
  }

  @Patch(':id/stock')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Update product stock' })
  updateStock(
    @Request() req,
    @Param('tenantId') tenantId: string,
    @Param('id') id: string,
    @Body() updateStockDto: UpdateStockDto,
  ) {
    return this.productsService.updateStock(id, req.user.userId, tenantId, updateStockDto.stock);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Delete product' })
  remove(
    @Request() req,
    @Param('tenantId') tenantId: string,
    @Param('id') id: string,
  ) {
    return this.productsService.remove(id, req.user.userId, tenantId);
  }
}
