import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Categories')
@Controller('tenants/:tenantId/categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Post()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Create category in store' })
  create(
    @Request() req,
    @Param('tenantId') tenantId: string,
    @Body() createCategoryDto: CreateCategoryDto,
  ) {
    return this.categoriesService.create(req.user.userId, tenantId, createCategoryDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all categories in store' })
  findAll(@Param('tenantId') tenantId: string) {
    return this.categoriesService.findAll(tenantId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get category by ID' })
  findOne(
    @Param('tenantId') tenantId: string,
    @Param('id') id: string,
  ) {
    return this.categoriesService.findOne(id, tenantId);
  }

  @Patch(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Update category' })
  update(
    @Request() req,
    @Param('tenantId') tenantId: string,
    @Param('id') id: string,
    @Body() updateCategoryDto: UpdateCategoryDto,
  ) {
    return this.categoriesService.update(id, req.user.userId, tenantId, updateCategoryDto);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Delete category' })
  remove(
    @Request() req,
    @Param('tenantId') tenantId: string,
    @Param('id') id: string,
  ) {
    return this.categoriesService.remove(id, req.user.userId, tenantId);
  }
}
