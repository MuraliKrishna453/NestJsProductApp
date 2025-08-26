import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './product.entity';
import { InjectModel } from '@nestjs/mongoose';
import { ProductMongo } from './product.schema';
import { Model } from 'mongoose';
import axios from 'axios';

@Injectable()
export class ProductsService {
  private readonly baseUrl = 'https://dummyjson.com/products';

  constructor(
    @InjectRepository(Product) private repo: Repository<Product>,
    @InjectModel('ProductMongo.name') private mongoModel: Model<ProductMongo>,
  ) {}

  async getProducts(skip: number = 0, limit: number = 10, q?: string) {
    const url = `${this.baseUrl}${q ? `/search?q=${q}` : ''}&limit=${limit}&skip=${skip}`;
    const response = await axios.get(`${url}skip=${skip}&limit=${limit}`);
    return response.data;
  }

  async getProductById(id: number) {
    const url = `${this.baseUrl}/${id}`;
    const response = await axios.get(url);
    return response.data;
  }

  async saveProductToMySQL(productData: any) {
    const product = this.repo.create(productData);
    return this.repo.save(product);
  }


  async saveProductToMongo(productData: any) {
    return this.mongoModel.create(productData);
  }
}
