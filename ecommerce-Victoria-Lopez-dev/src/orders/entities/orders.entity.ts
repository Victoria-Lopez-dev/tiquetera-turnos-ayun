import { User } from '../../users/entities/user.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  OneToOne,
} from 'typeorm';
import { OrderDetail } from './orders.detail.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity({
  name: 'orders',
})
export class Order {

    @ApiProperty({
      description:'id unico de la orden UUID (v4)',
      example:'a70d346a-f3c8-4bad-a5bc-5be9b84d126d'
    })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  // user_id:  (Relación 1:N) con users.
  @ManyToOne(() => User, (user) => user.orders)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({
    type: 'timestamp',
    nullable: false,
    default: () => 'CURRENT_TIMESTAMP',
  })
  date: Date;

  // Relación 1:1 con orderDetails.
  @OneToOne(() => OrderDetail, (orderDetail) => orderDetail.order)
  orderDetail: OrderDetail;
}
