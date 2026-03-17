import { registerAs } from '@nestjs/config';
import { enviroment } from './enviroment';

const config = {
  type: 'postgres',
  database: enviroment.DB_NAME,
  host: enviroment.DB_HOST,
  port: enviroment.DB_PORT as unknown as number,
  username: enviroment.DB_USERNAME,
  password: enviroment.DB_PASSWORD,
  entities: ['dist/**/*.entity{.ts,.js}'],
  migrations: ['dist/migrations/*{.ts,.js}'],
  autoLoadEntities: true,
  logging: false, //comando SQL
  synchronize: true,
  dropSchema:false, // pasar en false en produccion
};

export const typeOrmConfig = registerAs('typeorm', () => config);
//registramos el objeto de configuracion con el nombre "typeorm",asociamos este obejto de configuracion??
import { DataSource, DataSourceOptions } from 'typeorm';

export const connectionSource = new DataSource(config as DataSourceOptions);
// necesaria para poder correr las migraciones, desde la terminal con el comando: npm run typeorm migration:run
