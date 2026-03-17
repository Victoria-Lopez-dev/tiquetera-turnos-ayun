import { ApiProperty } from '@nestjs/swagger';
import { Category } from '../../categories/entities/categories.entity';
import { OrderDetail } from '../../orders/entities/orders.detail.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToMany,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity({
  name: 'products',
})
export class Product {
    @ApiProperty({
        description:'id unico de la orden UUID (v4)',
        example:'b6bf4e98-e05f-44ef-86b4-7f0ac7fc9f57'
      })
  @PrimaryGeneratedColumn('uuid')
  id: string;


  @ApiProperty({
    description:'string no mayor de 50 caracteres',
    example:'Logitech G Pro'
  })
  @Column({ type: 'varchar', length: 50, nullable: false, unique: true })
  name: string;


  @ApiProperty({
    description:'descripcion del producto',
    example:'The best keyboard in the world '
  })
  @Column({ type: 'varchar', nullable: false })
  description: string;


  // price: debe ser un número decimal con una precisión de 10 dígitos y una escala de 2 dígitos. No puede ser nulo.
  @ApiProperty({
    description:"numero decimal con el precio de la orden ",
    example:1111.22
  })
  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  price: number;


  @ApiProperty({
    description:"cantidad de stock del producto",
    example:11
  })
  @Column({ type: 'int', nullable: false })
  stock: number;

  @ApiProperty({
    description:'string con la direccion de la imagen',
    example:'../assets/notImage.jpg  '
  })
  @Column({ type: 'varchar', default: '../assets/notImage.jpg' })
  imgUrl: string;

  // category_id  (Relación 1:N).
  //@OneToMany()

  @ApiProperty({
    type:()=> [Category],
    description:'categorias asociadas al detalle del producto'
  })

  @ManyToOne(() => Category, (category) => category.product_id, {
    nullable: false,
  })
  category: Category;

  @ApiProperty({
    type:()=> [OrderDetail],
    description:'detalle de la orden asociadas al detalle del producto'
  })
  // Relación N:N con orderDetails.
  @ManyToMany(() => OrderDetail, (orderDetail) => orderDetail.products)
  orderDetails: OrderDetail[];
}
