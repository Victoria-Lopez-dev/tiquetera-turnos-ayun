import { BadRequestException, Injectable } from '@nestjs/common';
import { OrdersRepository } from './orders.repository';
import { CreateOrderDto } from './dtos/CreateOrderDto.dto';
import { Order } from './entities/orders.entity';

@Injectable()
export class OrdersService {
  constructor(private readonly ordersRepository: OrdersRepository) {}

  getOrder(id: string): Promise<Order> {
    return this.ordersRepository.getOrder(id);
  }

  addOrder(order: CreateOrderDto,id:string): Promise<Order[]> {
     const{userId}=order;
  
    if(userId !== id)throw new BadRequestException('Solamente se pueden generar ordenes para el mismo usuario que lo solicita')
    return this.ordersRepository.addOrder(order);
  }
}
