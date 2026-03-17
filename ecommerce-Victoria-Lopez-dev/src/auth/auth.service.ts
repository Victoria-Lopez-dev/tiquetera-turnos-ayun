import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateUserDto } from '../users/dtos/CreateUserDto.dto';
import { UsersRepository } from '../users/users.repository';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import firstAdmin from '../utils/firstAdmin_seed.json'
import { User } from 'src/users/entities/user.entity';
@Injectable()
export class AuthService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly jwtService: JwtService,
  ) {}
  getAuth(): string {
    return 'Auth';
  }

  async signIn(email: string, password: string): Promise<string> {
    let userFound = await this.usersRepository.getUserByEmail(email);
    // evita continuar si no coincide la password, ya que la verificacion del email maneja el error en caso que no exista usuario con ese email

    if (!userFound || userFound.isActive === false) {
      throw new BadRequestException('Email o password incorrectos');
    }

    let passwordOk = await bcrypt.compare(password, userFound.password);
    if (!passwordOk) {
      throw new BadRequestException('Email o password incorrectos');
    }

    //firmar el token
    const payload = {
      id: userFound.id,
      email,
      isAdmin: userFound.isAdmin,
    };
    const token = this.jwtService.sign(payload);
    return token;
  }

  async signUp(newUser: CreateUserDto):Promise<Omit<User,"password"|"isAdmin">> {
    const { email, password } = newUser;
    if (!email || !password)
      throw new BadRequestException('Se necesitan email y password');

   
    const foundUser = await this.usersRepository.getUserByEmail(email);

    if (foundUser?.isActive)
      throw new BadRequestException(
        ` el email ${email} ya se encuentra registrado`,
      );

  
    const hashPassword = await bcrypt.hash(password, 10);
   
    const idNewUser = await this.usersRepository.addUser({
      ...newUser,
      password: hashPassword,
    });

    //devolvemos el user sin password
    return await this.usersRepository.getUserById(idNewUser);
  }

  async createFirstAdmin(): Promise<Partial<CreateUserDto>> {
    
    let foundUser = await this.usersRepository.getUserByEmail(firstAdmin.email);
    if (foundUser) {
      return foundUser;
    }
    const {password} = firstAdmin;
    const hashPassword = await bcrypt.hash(password, 10);
  
    return await this.usersRepository.createFirstAdmin({
      ...firstAdmin,
      password: hashPassword,
    });
  }
}
