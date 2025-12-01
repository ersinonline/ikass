import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Multi-Tenant E-Commerce API - v1.0';
  }
}
