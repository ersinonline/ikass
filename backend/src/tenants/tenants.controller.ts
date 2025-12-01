import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { TenantsService } from './tenants.service';
import { CreateTenantDto } from './dto/create-tenant.dto';
import { UpdateTenantDto } from './dto/update-tenant.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Tenants (Stores)')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('tenants')
export class TenantsController {
  constructor(private readonly tenantsService: TenantsService) {}

  @Post()
  @ApiOperation({ summary: 'Create new store' })
  create(@Request() req, @Body() createTenantDto: CreateTenantDto) {
    return this.tenantsService.create(req.user.userId, createTenantDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all my stores' })
  findAll(@Request() req) {
    return this.tenantsService.findAll(req.user.userId);
  }

  @Get('slug/:slug')
  @ApiOperation({ summary: 'Get store by slug (public)' })
  findBySlug(@Param('slug') slug: string) {
    return this.tenantsService.findBySlug(slug);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get store by ID' })
  findOne(@Request() req, @Param('id') id: string) {
    return this.tenantsService.findOne(id, req.user.userId);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update store' })
  update(@Request() req, @Param('id') id: string, @Body() updateTenantDto: UpdateTenantDto) {
    return this.tenantsService.update(id, req.user.userId, updateTenantDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete store' })
  remove(@Request() req, @Param('id') id: string) {
    return this.tenantsService.remove(id, req.user.userId);
  }
}
