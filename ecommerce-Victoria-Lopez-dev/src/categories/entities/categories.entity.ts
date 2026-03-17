import { ApiProperty } from '@nestjs/swagger';
import { Product } from '../../products/entities/product.entity';
import {
  Column,
  Entity,
  JoinColumn,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity({ name: 'categories' })
export class Category {
  @ApiProperty({
      description:'id unico de la orden UUID (v4)',
      example:' e69047c4-3983-40ec-bd13-124956cfb284'
    })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({
    description:'string no mayor de 50 caracteres con el nombre de la categoria',
    example:'smartphone'
  })
  @Column({ type: 'varchar', length: 50, nullable: false, unique: true })
  name: string;

  @ApiProperty({
    type:()=> [Product],
    description:'productos asociados al detalle de la categoria'
  })
  @OneToMany(() => Product, (product) => product.category)
  @JoinColumn()
  product_id: Product[];
}
