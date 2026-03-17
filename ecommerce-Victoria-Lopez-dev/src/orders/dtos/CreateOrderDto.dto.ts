import { ApiProperty, PartialType } from '@nestjs/swagger';
import { ArrayMinSize, IsArray, IsNotEmpty, IsUUID } from 'class-validator';

class OrderProductDto {
  @ApiProperty({
    description:'id unico de la orden UUID (v4)',
    example:'a70d346a-f3c8-4bad-a5bc-5be9b84d126d'
  })
  @IsNotEmpty({ message: 'el campo Id  no puede estar vacío' })
  @IsUUID(4, { message: 'el campo Id  debe ser un UUID v4' })
  id: string;
}
export class CreateOrderDto {

 @ApiProperty({
    description:'id unico de la orden UUID (v4)',
    example:'8ded6421-84ca-4e25-b9bd-0efc1d4bdf6f'
  })
  @IsNotEmpty({ message: 'el campo Id  no puede estar vacío' })
  @IsUUID(4, { message: 'el campo Id  debe ser un UUID v4' })
  userId: string;


  @IsArray()
  @ArrayMinSize(1, {
    message: 'La lista de productos debe contener  al menos un elemento ',
  })
  products: Partial<OrderProductDto[]>;
}
export class newOrderDto extends PartialType(CreateOrderDto){}