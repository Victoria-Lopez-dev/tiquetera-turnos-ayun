import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { enviroment } from './config/enviroment';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const PORT = enviroment.BACK_PORT;
  const HOST = enviroment.BACK_HOST;

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true, 
    }),
  );
//swagger
  const config = new DocumentBuilder()
    .setTitle('Proyecto M4 -Back Victoria Lopez')
    .setDescription('Ecomerce creada con NestJs como proyecto para el modulo 4')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory);

  await app.listen(PORT);
  console.log(`Servidor escuchando en http:\\${HOST}:${PORT}/`);
}
bootstrap();
