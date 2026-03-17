import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  JoinColumn,
} from 'typeorm';
import { Order } from '../../orders/entities/orders.entity';
import { ApiHideProperty, ApiProperty } from '@nestjs/swagger';

@Entity({
  name: 'users',
})
export class User {
  @ApiProperty({
    description:'id unico de la orden UUID (v4)',
    example:'8ded6421-84ca-4e25-b9bd-0efc1d4bdf6f'
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

 @ApiProperty({
    description:'string no mayor de 50 caracteres',
    example:'testUser'
  })
  @Column({ type: 'varchar', length: 50, nullable: false })
  name: string;

   @ApiProperty({
    description:'correo electronico no mayor a 50 caracteres',
    example:'testuser@mail.com'
  })
  @Column({ type: 'varchar', length: 50, nullable: false, unique: true })
  email: string;


  @ApiProperty({
    description:"password segura encriptada",
    example:' $2b$10$Jv1R2yVwmatcJFlF96fCQeI4Z3wdltUVZ6KqAwZ5Igv9QF6m8LNae'
  })
  @Column({ type: 'varchar', length: 60, nullable: false })
  password: string;

  @ApiProperty({
    description:'numero telefonico de tipo number',
    example:11111111
  })
  @Column({ type: 'int', nullable: true })
  phone: number;

  @ApiProperty({
    description:"password segura encriptada",
    example:' $2b$10$Jv1R2yVwmatcJFlF96fCQeI4Z3wdltUVZ6KqAwZ5Igv9QF6m8LNae'
  })
  @Column({ type: 'varchar', length: 50 })
  country: string;

  @ApiProperty({
    description:"password segura encriptada",
    example:' $2b$10$Jv1R2yVwmatcJFlF96fCQeI4Z3wdltUVZ6KqAwZ5Igv9QF6m8LNae'
  })
  @Column({ type: 'text' })
  address: string;

  @ApiProperty({
    description:"password segura encriptada",
    example:' $2b$10$Jv1R2yVwmatcJFlF96fCQeI4Z3wdltUVZ6KqAwZ5Igv9QF6m8LNae'
  })
  @Column({ type: 'varchar', length: 50 })
  city: string;

  @ApiHideProperty()
  @Column({ default: false })
  isAdmin: boolean;

  @ApiProperty({
    description:"password segura encriptada",
    example:' $2b$10$[Jv1R2yVwmatcJFlF96fCQeI4Z3wdltUVZ6KqAwZ5Igv9QF6m8LNae]'
  })
  @OneToMany(() => Order, (order) => order.user)
  @JoinColumn({ name: 'order_id' })
  orders: Order[];

  @ApiProperty({
    description:"booleano que indica si el usuario esta activo o no",
    example:true
  })
  @Column({ type: 'boolean', default: true })
  isActive: boolean;
}
