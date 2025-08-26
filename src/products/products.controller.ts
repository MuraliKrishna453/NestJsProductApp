import { Controller, Get, Param, Query } from '@nestjs/common';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private readonly service: ProductsService) {}

  @Get()
  async getAll(
    @Query('skip') skip = 0,
    @Query('limit') limit = 10,
    @Query('q') q?: string,
  ) {
    return this.service.getProducts(skip, limit, q);
  }

  @Get(':id')
  async getProductById(@Param('id') id: number) {
    return this.service.getProductById(id);
  }
}
