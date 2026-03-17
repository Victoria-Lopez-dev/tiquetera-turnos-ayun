import {
  IsEmail,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsEmpty,
  IsString,
  IsStrongPassword,
  Length,
  Validate,
} from 'class-validator';
import { ApiHideProperty, PickType } from '@nestjs/swagger';
import { MatchPassword } from '../../common/decorators/matchPassword.decorator';
export class CreateUserDto {
  /**
   * debe tener entre 3 y 80 caracteres
   * @example 'Usuario 1'
   */
  @IsNotEmpty({ message: 'el campo Nombre  no puede estar vacío' })
  @IsString({ message: 'Nombre debe ser un string' })
  @Length(3, 80, {
    message: 'El campo Nombre debe tener entre 3 y 80 caracteres',
  })
  name: string;

  /**
   * debe ser un correo valido
   * @example 'usuario1@mail.com'
   */

  @IsNotEmpty({ message: 'el campo Email no puede estar vacío' })
  @IsString({ message: 'el email debe ser un string' })
  @IsEmail({}, { message: 'el email debe ser un correo valido' })
  email: string;

  /**
   * contraseña debe ser un string y
   *  tener por lo menos 1 mayuscula, 1 minuscula,1 caracteres especial y 1 numero
   * @example 'aaBB33##'
   */

  @IsNotEmpty({
    message: 'el campo contraseña no puede estar vacío',
  })
  @IsString({
    message: 'contraseña debe ser un string',
  })
  @IsStrongPassword(
    {
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1,
    },
    {
      message:
        'El campo password debe tener por lo menos 1 mayuscula, 1 minuscula,1 caracteres especial y 1 numero',
    },
  )
  @Length(8, 15, {
    message: 'El campo password debe tener entre 8 y 15 caracteres',
  })
  password: string;

  /**
   * Debe coincidir con la password
   * @example 'aaBB33##'
   */
  @IsNotEmpty()
  @Validate(MatchPassword, ['password'])
  confirmPassword: string;

  /**
   * EL telefono debe ser un numero
   * @example 11111111
   */
  @IsNotEmpty({ message: 'el campo Telefono no puede estar vacío' })
  @IsNumber(
    { allowNaN: false, allowInfinity: false },
    {
      message: 'EL telefono debe ser un numero ',
    },
  )
  phone: number;


  /**
   * EL Pais debe tener entre 5 y 20 caracteres
   * @example Argentina
   */
  @IsString({ message: 'Pais debe ser un string' })
  @Length(5, 20, {
    message: 'El campo Pais debe tener entre 5 y 20 caracteres',
  })
  country: string;


/**
   * la direccion debe tener entre 3 y 80 caracteres
   * @example 'Calle 1234'
   */
  @IsString({
    message: 'Direccion debe ser un string',
  })
  @Length(3, 80, {
    message: 'El campo Direccion debe tener entre 3 y 80 caracteres',
  })
  address: string;

/**
   * la Ciudad debe tener entre 5 y 20 caracteres
   * @example 'Buenos Aires'
   */
  @IsString({ message: 'Ciudad debe ser un string' })
  @Length(5, 20, {
    message: 'El campo Ciudad debe tener entre 5 y 20 caracteres',
  })
  city: string;


  @ApiHideProperty()
  @IsEmpty()
  isAdmin: boolean;
}

export class UpdateUserDto {
  @ApiHideProperty()
  @IsEmpty({
    message: 'el campo Nombre  no se puede modificar',
  })
  name: string;

  @ApiHideProperty()
  @IsEmpty({
    message: 'el campo Email no puede ser modificado ',
  })
  email: string;

   /**
   * contraseña debe ser un string y
   *  tener por lo menos 1 mayuscula, 1 minuscula,1 caracteres especial y 1 numero
   * @example 'nuevaPass1#'
   */
  @IsOptional()
  @IsString({
    message: 'contraseña debe ser un string',
  })
  @IsStrongPassword(
    {
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1,
    },
    {
      message:
        'El campo password debe tener por lo menos 1 mayuscula, 1 minuscula,1 caracteres especial y 1 numero',
    },
  )
  @Length(8, 15, {
    message: 'El campo password debe tener entre 8 y 15 caracteres',
  })
  password: string;

  /**
   * EL telefono debe ser un numero
   * @example 11111111
   */
  @IsOptional()
  @IsNumber(
    { allowNaN: false, allowInfinity: false },
    {
      message: 'EL telefono debe ser un numero ',
    },
  )
  phone: number;

  /**
   * EL Pais debe tener entre 5 y 20 caracteres
   * @example Argentina
   */
  @IsOptional()
  @IsString({ message: 'Pais debe ser un string' })
  @Length(5, 20, {
    message: 'El campo Pais debe tener entre 5 y 20 caracteres',
  })
  country: string;

  /**
   * la direccion debe tener entre 3 y 80 caracteres
   * @example 'Calle 1234'
   */
  @IsOptional()
  @IsString({
    message: 'Direccion debe ser un string',
  })
  @Length(3, 80, {
    message: 'El campo Direccion debe tener entre 3 y 80 caracteres',
  })
  address: string;

  /**
   * la Ciudad debe tener entre 5 y 20 caracteres
   * @example 'Buenos Aires'
   */
  @IsOptional()
  @IsString({ message: 'Ciudad debe ser un string' })
  @Length(5, 20, {
    message: 'El campo Ciudad debe tener entre 5 y 20 caracteres',
  })
  city: string;
}

export class LoginUserDto extends PickType(CreateUserDto, ['email']) {
    /**
   * contraseña debe ser un string y
   *  tener por lo menos 1 mayuscula, 1 minuscula,1 caracteres especial y 1 numero
   * @example 'aaBB33##'
   */
  @IsNotEmpty({
    message: 'el campo contraseña no puede estar vacío',
  })
  @IsString({
    message: 'contraseña debe ser un string',
  })
  password: string;
}
