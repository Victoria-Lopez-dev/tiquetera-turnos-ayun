import { Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    console.log('Middleware ');
    const { method, originalUrl } = req;
    const dateNow = new Date();
    const date = dateNow.toLocaleDateString();
    const time = dateNow.toLocaleTimeString();
    console.log(
      `metodo: ${method}, ruta: ${originalUrl}, fecha:${date}, hora:${time}`,
    );

    next();
  }
}
