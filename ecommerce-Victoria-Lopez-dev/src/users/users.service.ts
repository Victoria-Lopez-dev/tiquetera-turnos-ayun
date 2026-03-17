import { Injectable } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { User } from './entities/user.entity';
import { CreateUserDto, UpdateUserDto } from './dtos/CreateUserDto.dto';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async getAllUsers(
    page: number,
    limit: number,
  ): Promise<Omit<User, 'password' | 'isAdmin'>[]> {
    return await this.usersRepository.getAllUsers(page, limit);
  }

  async getUserById(id: string): Promise<Omit<User, 'password' | 'isAdmin'>> {
    return await this.usersRepository.getUserById(id);
  }

  async addUser(newUser: CreateUserDto): Promise<string> {
    return await this.usersRepository.addUser(newUser);
  }

  async updateUser(id: string, data: UpdateUserDto): Promise<string> {
    return await this.usersRepository.updateUser(id, data);
  }

  async deleteUser(id: string): Promise<string> {
    return await this.usersRepository.deleteUser(id);
  }
}
