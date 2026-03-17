import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Observable } from 'rxjs';
import { Role } from '../../common/enums/roles.enum';
import { enviroment } from '../../config/enviroment';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest(); // tomo el contexto,lo transformo a formato HTTP(que conozco), y obtengo la request
    const authHeader = request.headers['authorization']; //obtengo lo que viene de authorization en el header(donde vendria el Bearer...)

    if (!authHeader) throw new UnauthorizedException('No se envio el token');

    const [type, token] = authHeader.split(' '); //para obtener el 'token' sin el "Bearer"

    if (!token || type !== 'Bearer') {
      throw new UnauthorizedException(
        'No se envio token o metodo de validacion incorrecto',
      );
    } //si no mando nada el usuario

    try {
      const payload = this.jwtService.verify(token, {
        secret: enviroment.JWT_SECRET,
      });

      payload.roles = payload.isAdmin ? [Role.Admin] : [Role.User];
      request.userPayload = payload;
      return true;
    } catch (error: any) {
      if (error.name === 'TokenExpiredError') {
        throw new UnauthorizedException('El token ha expirado');
      }
      throw new UnauthorizedException('Token invalido');
    }
  }
}
