import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Order } from './entities/orders.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrderDetail } from './entities/orders.detail.entity';
import { User } from '../users/entities/user.entity';
import { Product } from '../products/entities/product.entity';

@Injectable()
export class OrdersRepository {
  constructor(
    @InjectRepository(Order)
    private orderRepository: Repository<Order>,
    @InjectRepository(OrderDetail)
    private orderDetailRepository: Repository<OrderDetail>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
  ) {}
  async getOrder(id: string): Promise<Order> {
    const order = await this.orderRepository.findOne({
      where: { id },
      relations: {
        orderDetail: {
          products: true,
        },
      },
    });

    if (!order)
      throw new NotFoundException(`Orden con  id ${id} no encontrada`);
    return order;
  }

  async addOrder(order: any): Promise<Order[]> {
    const { userId, products } = order;
    // Verifica la existencia del usuario y lo busca por id.
    const userFound = await this.userRepository.findOneBy({ id: userId });
    if (!userFound)
      throw new NotFoundException(`Usuario con id ${userId} no encontrado`);


  const ids = products.filter((prod:Product) => typeof prod !== 'string').map((p:Product) => p.id);

  
        const hasDuplicates = new Set(ids).size !== ids.length;

        if (hasDuplicates) {
                throw new BadRequestException('Hay productos duplicados en la orden') ;
        }

    
    //mapeo los productos para: verificar si existe el producto,asociar el id con el producto y modificar el stock del producto en su tabla
    const productsArray = await Promise.all(
        
      products.map(async (prod) => {
        
        const productFound = await this.productRepository.findOneBy({
          id: prod.id,
        });
          console.log(productFound)
        if (productFound === null || productFound.stock == 0) throw new BadRequestException(`Producto con id ${prod.id} no encontrado`);
 

      await this.productRepository.update(
          { id: prod.id },
          { stock: productFound.stock - 1},
        );
        return productFound;
      }),
    );

    
    const total = productsArray.reduce((sum, product) => {
      return sum + Number(product.price)}, 0);

    productsArray.forEach((product) => {
      let sum=0
      console.log(sum+Number(product.price));
    });
    // Crea un registro en la tabla orders con el usuario encontrado.
    const createdOrder = new Order();
    createdOrder.date = new Date();
    createdOrder.user = userFound;

    const newOrder = await this.orderRepository.save(createdOrder);

    //crea 'orderdetail' y lo inserta en la DB
    const createOrderDetail = new OrderDetail();
    createOrderDetail.price = Number(Number(total).toFixed(2));
    createOrderDetail.products = productsArray;
    createOrderDetail.order = newOrder;

    await this.orderDetailRepository.save(createOrderDetail);

    // Devuelve la orden de compra con el precio y id del detalle de compra.
    return await this.orderRepository.find({
      where: { id: newOrder.id },
      relations: {
        orderDetail: true,
      },
    });
  }
}
