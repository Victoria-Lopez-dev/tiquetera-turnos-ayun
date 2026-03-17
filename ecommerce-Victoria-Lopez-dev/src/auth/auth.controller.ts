import { Controller, Get, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto, LoginUserDto } from '../users/dtos/CreateUserDto.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get()
  getAuth(): string {
    return this.authService.getAuth();
  }

  @Post('signin')
  async signIn(@Body() credential: LoginUserDto): Promise<string> {

    const { email, password } = credential;
    console.log(credential);
    return await this.authService.signIn(email, password);
  }

  @Post('signup')
  async signUp(@Body() newUser: CreateUserDto) {
    return await this.authService.signUp(newUser);
  }
}
