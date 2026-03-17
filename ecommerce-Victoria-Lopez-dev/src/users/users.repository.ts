import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from './entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUserDto, UpdateUserDto } from './dtos/CreateUserDto.dto';

@Injectable()
export class UsersRepository {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async getAllUsers(
    page: number,
    limit: number,
  ): Promise<Omit<User, 'password' | 'isAdmin'>[]> {
    const start = (page - 1) * limit;
    const end = start + limit;
    // return  userList.map(({password,...userNoPassword})=> userNoPassword);
    let userList = await this.usersRepository.find({
      where: { isActive: true },
      skip: start,
      take: start + limit,
    });

    return userList.map(({ password, ...userNoPassword }) => userNoPassword);
  }

  async getUserById(id: string): Promise<Omit<User, 'password' | 'isAdmin'>> {
    let userFound = await this.usersRepository.findOne({
      where: { id },
      relations: {
        orders: true,
      },
    });

    if (userFound == null)
      throw new NotFoundException(`no se encontro el usuario con id ${id}`);
    const { password, isAdmin, ...finalUserFound } = userFound;
    return finalUserFound;
  }

  async addUser(newUser: CreateUserDto): Promise<string> {
    const userCreated = await this.usersRepository.save(newUser);

    return userCreated.id;
  }

  async updateUser(id: string, data: UpdateUserDto): Promise<string> {
    let userFound = await this.usersRepository.findOneBy({ id });

    if (!userFound)
      throw new NotFoundException(`no se encontro el usuario con id ${id}`);
    let userUpdate = await this.usersRepository
      .createQueryBuilder()
      .update(User)
      .set(data)
      .where('id = :id', { id })
      .execute();
    return id;
  }

  async deleteUser(id: string): Promise<string> {
    //Verifica la existencia del usuario
    let userFound = await this.usersRepository.findOneBy({ id });

    if (userFound == null)
      throw new NotFoundException(`no se encontro el usuario con id ${id}`);

    await this.usersRepository.update(id, { isActive: false }); //delete logico
    return id;
  }

  async getUserByEmail(email: string): Promise<User | null> {
    let userFound = await this.usersRepository.findOneBy({ email });
    return userFound;
  }

  async createFirstAdmin(firstAdmin: Partial<CreateUserDto>): Promise<Partial<User>> {
    let userCreated = await this.usersRepository.save(firstAdmin);
    let { email, id, ...filteredUser } = userCreated;
    return { email, id };
  }
}
