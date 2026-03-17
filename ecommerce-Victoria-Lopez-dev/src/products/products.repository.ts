import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import data from '../utils/actividad_3.json';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from './entities/product.entity';
import { Repository } from 'typeorm';
import { Category } from '../categories/entities/categories.entity';
import { CreateProductDto, UpdateProductDto } from './dtos/CreateProduct.dto';

export interface IProduct {
  name: string;
  description: string;
  price: number;
  stock: boolean;
}

@Injectable()
export class ProductsRepository {
  constructor(
    @InjectRepository(Product)
    private productsRepository: Repository<Product>,
    @InjectRepository(Category)
    private categoriesRepository: Repository<Category>,
  ) {}

  async getAllProducts(page: number, limit: number): Promise<Product[]> {

    const start = (page - 1) * limit;
    return await this.productsRepository.find({
      relations: {
        category: true,
      },
      skip: start,
      take: start + limit,
    });
  }

  async getProductById(id: string): Promise<Product> {
    let productFound = await this.productsRepository.findOneBy({ id });
    if (!productFound)
      throw new NotFoundException(
        `el producto de id ${id} no se encuentra en la lista`,
      );
    return productFound;
  }

  async addProductsSeeder() {

    let response = data.map((prod) => this.createProducts(prod));
    await Promise.all(response);

    return 'pre carga realizada con exito';
  }
  async createProducts(dataProduct: CreateProductDto): Promise<string> {

    const categoryExist = await this.categoriesRepository.findOneBy({
      name: dataProduct.category,
    });

 
    if (!categoryExist)
      throw new BadRequestException(`La categoria ${dataProduct.category} no existe`);

    const product = new Product();
    product.name = dataProduct.name;
    product.description = dataProduct.description;
    product.price = dataProduct.price;
    product.stock = dataProduct.stock;
    product.category = categoryExist;

    if (dataProduct.imgUrl) product.imgUrl = dataProduct.imgUrl;
    await this.productsRepository
      .createQueryBuilder()
      .insert()
      .into(Product)
      .values(product)
      .orUpdate(['description', 'price', 'imgUrl', 'stock'], ['name'])
      .execute();

    return 'producto agregado';
  }

  async updateProduct(id: string, newData: Product): Promise<string> {
    let productFound = await this.productsRepository.findOneBy({ id });
    if (!productFound)
      throw new NotFoundException(`No se encontro un producto con el id ${id}`);
    await this.productsRepository.update(id, newData);
    return id;
  }

  async deleteProduct(id: string): Promise<string> {
    let productFound = await this.productsRepository.findOneBy({ id });
    if (!productFound)
      throw new NotFoundException(`No se encontro un producto con el id ${id}`);
    await this.productsRepository.delete(id);
    return productFound.id;
  }
  async findByName(nameReq:string):Promise<Product[]>{
    let productsFound=await this.productsRepository.find()
    let response = await productsFound.map((product)=>{
        if(product.name.includes(nameReq)){
          return product
        }
    })
    if(response!) throw new NotFoundException(`Producto de name ${nameReq } no encontrado`)
    return response
  }
}
