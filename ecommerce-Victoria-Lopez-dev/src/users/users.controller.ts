import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { User } from './entities/user.entity';
import { AuthGuard } from '../auth/guards/auth.guard';
import { UpdateUserDto } from './dtos/CreateUserDto.dto';
import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../auth/guards/role.guard';
import { Role } from '../common/enums/roles.enum';
import { ApiBearerAuth, ApiParam, ApiQuery } from '@nestjs/swagger';

@Controller('users') // /users
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  
  @Get()
  @ApiBearerAuth()
  @Roles(Role.Admin)
  @UseGuards(AuthGuard, RolesGuard)
  @ApiQuery(
   { name: 'limit',
    type: Number,
    example: 5,
    description: 'cantidad de items por pagina'})
  @ApiQuery(
  { name: 'page',
  type: Number,
  example: 1,
  description: 'paginado'})
  async getAllUsers(
    @Query('limit') limit: string,
    @Query('page') page: string,
  ): Promise<Omit<User, 'password' | 'isAdmin'>[]> {
    const pageNum = Number(page);
    const limitNum = Number(limit);

    //validacion de los query
    const validPage = !isNaN(pageNum) && pageNum > 0 ? pageNum : 1;
    const validLimit = !isNaN(limitNum) && limitNum > 0 ? limitNum : 5;
    return await this.usersService.getAllUsers(validPage, validLimit);
  }

  
  @Get(':id')
  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @ApiParam({
    name:'id',
    example:'72191ba6-289c-457c-bf8c-2924dd7edf99'
  })
  getUserById(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<Omit<User, 'password' | 'isAdmin'>> {
    return this.usersService.getUserById(id);
  }

  // POST
  // @Post()
  //  addUser(@Body() newUser:CreateUserDto):Promise<string>{

  //     return this.usersService.addUser(newUser)
  //  }

  
  @Put(':id')
  @ApiBearerAuth()
  @UseGuards(AuthGuard)
   @ApiParam({
    name:'id',
    example:'72191ba6-289c-457c-bf8c-2924dd7edf99'
  })
  updateUser(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() data: UpdateUserDto,
  ): Promise<string> {
    return this.usersService.updateUser(id, data);
  }

  //Validar en POST y PUT que la estructura de la entidad corresponda a la estructura de cada entidad.

  @Delete(':id')
  @ApiBearerAuth()
   @ApiParam({
    name:'id',
    example:'72191ba6-289c-457c-bf8c-2924dd7edf99'
  })
  @UseGuards(AuthGuard)
  deleteUser(@Param('id', ParseUUIDPipe) id: string): Promise<string> {
    return this.usersService.deleteUser(id);
  }
}
