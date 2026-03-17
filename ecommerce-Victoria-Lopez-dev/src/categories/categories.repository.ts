import { Injectable } from '@nestjs/common';
import data from '../utils/actividad_3.json';
import { Category } from './entities/categories.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class CategoriesRepository {
  constructor(
    @InjectRepository(Category)
    private categoriesRepository: Repository<Category>,
  ) {}

  async getAllCategories(): Promise<Category[]> {
    return await this.categoriesRepository.find();
  }
  async addCategories(): Promise<string> {
    const insertPromise = data.map(
      (element) =>
        this.categoriesRepository
          .createQueryBuilder()
          .insert()
          .into(Category)
          .values({ name: element.category })
          .orIgnore()
          .execute(),
      //se crea un query Builder por cada categoria donde se pide insertar en la tabla el name de la categoria o ignorar si ya se encuentra este en la tabla y ejecutarlo.
    );

    //espera a que terminen todas las promesas para el return
    await Promise.all(insertPromise);
    return ' Categoria agregada con exito';
  }

  //Resto del crud
}
