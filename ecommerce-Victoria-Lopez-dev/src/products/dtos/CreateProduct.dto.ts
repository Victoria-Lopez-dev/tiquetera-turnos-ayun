import {
  IsNotEmpty,
  IsNumber,
  IsString,
  MaxLength,
  IsInt,
  IsUUID,
  ArrayMinSize,
  IsObject,
  IsOptional,
} from 'class-validator';
import { Transform } from 'class-transformer';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { isUUID } from 'validator';

export class OrderDetailProductDto {
  @IsNotEmpty({ message: 'el campo Id  no puede estar vacío' })
  @IsUUID(4, { message: 'el campo Id  debe ser un UUID v4' })
  id: string;
}
export class CreateProductDto {

  @ApiProperty({
    description:'string no mayor de 50 caracteres',
    example:'Logitech G Pro'
  })
  @IsNotEmpty({ message: 'el campo Nombre  no puede estar vacío' })
  @IsString({ message: 'el campo nombre debe ser un string' })
  @MaxLength(50, { message: 'Nombre debe ser un string' })
  name: string;

   @ApiProperty({
    description:'descripcion del producto',
    example:'The best keyboard in the world '
  })
  @IsNotEmpty({ message: 'el campo Descripcion  no puede estar vacío' })
  @IsString({ message: 'el campo Descripcion debe ser un string' })
  description: string;

  @Transform(({ value }) => {
    if (value === null || value === undefined) return value;

    const adjustFormat = value.toString().replace(',', '.');
    const num = Number(adjustFormat);

    if (isNaN(num)) {
      throw new Error('Precio inválido');
    }

    return Number(num.toFixed(2));
  })

  @ApiProperty({
      description:"numero decimal con el precio de la orden ",
      example:111.22
    })
  @IsNotEmpty({ message: 'el campo Precio  no puede estar vacío' })
  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'El precio debe tener hasta 2 decimales' },
  )
  price: number;

   @ApiProperty({
    description:'descripcion del producto',
    example:11
  })
  @IsNotEmpty({ message: 'el campo Stock  no puede estar vacío' })
  @IsInt({ message: 'el campo stock debe ser un numero entero' })
  stock: number;

   @ApiProperty({
    description:'string con la direccion de la imagen',
    example:'../assets/notImage.jpg  '
  })
  @IsOptional()
  @IsString({ message: 'la imagen debe ser un string' })
  imgUrl?: string;

  @ApiProperty({
        description:'el campo categoria  no puede estar vacío',
        example:'mouse'
      })
  
  @IsNotEmpty({ message: 'el campo categoria  no puede estar vacío' })
  @IsString({message:'el campo categoria debe ser un string valido'})
  category: string;
}
export class UpdateProductDto extends PartialType(CreateProductDto){
   @IsNotEmpty({ message: 'el campo categoria  debe ser un UUID v4' })
  @IsUUID(4, { message: 'el campo Id  debe ser un UUID v4' })
  category?: string;
}
