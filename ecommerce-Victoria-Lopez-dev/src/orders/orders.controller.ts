import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Req,
  Request,
  UseGuards,
} from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dtos/CreateOrderDto.dto';
import { Order } from './entities/orders.entity';
import { AuthGuard } from '../auth/guards/auth.guard';
import { ApiBearerAuth, ApiParam } from '@nestjs/swagger';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @ApiBearerAuth()
  @Get(':id')
   @ApiParam({
      name:'id',
      example:'72191ba6-289c-457c-bf8c-2924dd7edf99'
    })
  @UseGuards(AuthGuard)
  getOrder(@Param('id', ParseUUIDPipe) id: string): Promise<Order> {
    return this.ordersService.getOrder(id);
  }

  @ApiBearerAuth()
  @Post()
  @UseGuards(AuthGuard)
  addOrder(@Req() req: Request,@Body() order: CreateOrderDto): Promise<Order[]> {
   
    const id= (req as any).userPayload.id
    return this.ordersService.addOrder(order,id);
  }
}

