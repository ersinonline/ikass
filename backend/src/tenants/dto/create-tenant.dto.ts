import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, Matches, IsBoolean, IsObject } from 'class-validator';

export class CreateTenantDto {
  @ApiProperty({ example: 'My Online Store' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    example: 'my-store',
    description: 'Unique slug for subdomain (e.g., my-store.ikas.com)'
  })
  @IsString()
  @IsNotEmpty()
  @Matches(/^[a-z0-9-]+$/, {
    message: 'Slug can only contain lowercase letters, numbers and hyphens',
  })
  slug: string;

  @ApiProperty({ example: 'Best online store for fashion', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: 'https://example.com/logo.png', required: false })
  @IsString()
  @IsOptional()
  logo?: string;

  @ApiProperty({ example: 'www.mystore.com', required: false })
  @IsString()
  @IsOptional()
  domain?: string;

  @ApiProperty({ example: true, required: false })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;

  @ApiProperty({
    example: { theme: 'light', currency: 'TRY', language: 'tr' },
    required: false
  })
  @IsObject()
  @IsOptional()
  settings?: any;
}
