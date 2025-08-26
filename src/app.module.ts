import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { ProductsController } from './products/products.controller';
import { ProductsService } from './products/products.service';
import { ProductMongo, ProductMongoSchema } from './products/product.schema';

@Module({
  imports: [
    TypeOrmModule.forRoot({}),
    MongooseModule.forRoot('mongodb://localhost:27017/productsdb'),
    MongooseModule.forFeature([
      { name: ProductMongo.name, schema: ProductMongoSchema },
    ]),
  ],
  controllers: [ProductsController],
  providers: [ProductsService],
})
export class AppModule {}
