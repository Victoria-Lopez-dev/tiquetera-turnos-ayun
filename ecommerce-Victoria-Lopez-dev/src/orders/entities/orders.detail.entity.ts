import {
  Column,
  Entity,
  JoinColumn,
  JoinTable,
  ManyToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Order } from './orders.entity';
import { Product } from '../../products/entities/product.entity';
import { ApiHideProperty, ApiProperty } from '@nestjs/swagger';

@Entity({ name: 'orderDetails' })
export class OrderDetail {

    @ApiProperty({
    description:'id unico de la orden UUID (v4)',
    example:'a70d346a-f3c8-4bad-a5bc-5be9b84d126d'
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

@ApiProperty({
    description:"numero decimal con el precio de la orden ",
    example:1111.22
  })
  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  price: number;

  // order_id: Relación 1:1 con orders.
  @ApiProperty({
    type:()=>[Order],
    description:"ordenes asociados al detalle de la orden"
  })
  @ApiHideProperty()
  @OneToOne(() => Order, (order) => order.orderDetail)
  @JoinColumn({ name: 'order_id' })
  order: Order;

  @ApiProperty({
    type:()=>[Product],
    description:"productos asociados al detalle de la orden"
  })
  // Relación N:N con products.
  @ManyToMany(() => Product)
  @JoinTable({
    name: 'orderdetails_products',
    joinColumn: {
      name: 'product_id',
      referencedColumnName: 'id',
    },
    inverseJoinColumn: {
      name: 'orderdetail_id',
      referencedColumnName: 'id',
    },
  })
  products: Product[];
}
