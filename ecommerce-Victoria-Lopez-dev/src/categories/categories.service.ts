import { Injectable } from '@nestjs/common';
import { CategoriesRepository } from './categories.repository';
import { Category } from './entities/categories.entity';

@Injectable()
export class CategoriesService {
  constructor(private readonly categoriesRepository: CategoriesRepository) {}
  async addCategories(): Promise<string> {
    await this.categoriesRepository.addCategories();
    return 'categoria cargada con exito';
  }
  async getAllCategories(): Promise<Category[]> {
    return await this.categoriesRepository.getAllCategories();
  }
}
