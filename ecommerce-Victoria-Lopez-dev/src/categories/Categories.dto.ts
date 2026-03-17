import { IsNotEmpty, IsString, IsUUID, MaxLength } from 'class-validator';

export class CategoriesDto {
  @IsNotEmpty({ message: 'el campo Id  no puede estar vacío' })
  @IsUUID(4, { message: 'el campo Id  debe ser un UUID v4' })
  id: string;

  @IsNotEmpty({ message: 'el campo Nombre  no puede estar vacío' })
  @IsString({ message: 'el campo Nombre debe ser un string' })
  @MaxLength(50, {
    message: 'el campo Nombre no puede superar los 50 caracteres',
  })
  name: string;
}
