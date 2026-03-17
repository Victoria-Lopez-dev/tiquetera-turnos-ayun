import { Injectable, NotFoundException } from '@nestjs/common';
import { FileUploadRepository } from './file-upload.repository';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from '../products/entities/product.entity';
import { Repository } from 'typeorm';

@Injectable()
export class FileUploadService {
  constructor(
    private readonly fileUploadRepository: FileUploadRepository,
    @InjectRepository(Product)
    private readonly producRepository: Repository<Product>,
  ) {}

  async uploadImage(id: string, file: Express.Multer.File) {
    //verificar que el producto exista
    const foundProduct = await this.producRepository.findOneBy({ id });
    if (!foundProduct)
      throw new NotFoundException(`No se encontro un producto con el id ${id}`);

    //guardar la imagen en cloudinary
    const response = await this.fileUploadRepository.uploadImage(file);

    if (!response.secure_url)
      throw new NotFoundException('Error al cargar imagen en Cloudinary');

    //modifico la imgUrl en DB
    await this.producRepository.update(id, {
      imgUrl: response.secure_url,
    });

    const updateProduct = await this.producRepository.findOneBy({ id });
    return updateProduct;
  }
}
