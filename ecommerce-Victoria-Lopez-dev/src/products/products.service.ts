import { Injectable } from '@nestjs/common';
import { ProductsRepository } from './products.repository';
import { Product } from './entities/product.entity';
import { CreateProductDto } from './dtos/CreateProduct.dto';

@Injectable()
export class ProductsService {
  constructor(private readonly productsRepository: ProductsRepository) {}

  async getAllProducts(page: number, limit: number): Promise<Product[]> {
    return await this.productsRepository.getAllProducts(page, limit);
  }
  async addProductsSeeder(): Promise<string> {
    return await this.productsRepository.addProductsSeeder();
  }

  async getProductById(id: string): Promise<Product> {
    return this.productsRepository.getProductById(id);
  }

  async createProduct(dataProduct: CreateProductDto): Promise<string> {
    return await this.productsRepository.createProducts(dataProduct);
  }

  async updateProduct(id: string, newData: any): Promise<string> {
    return await this.productsRepository.updateProduct(id, newData);
  }

  async deleteProduct(id: string): Promise<string> {
    return await this.productsRepository.deleteProduct(id);
  }
  async findByName(name:string):Promise<Product[]>{
    return await this.productsRepository.findByName(name)
  }
}
