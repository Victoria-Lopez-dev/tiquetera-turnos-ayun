import * as dotenv from 'dotenv';
dotenv.config({ path: '.env.development' }); //configuro de donde obtenr las variables de entorno

export const enviroment = {
  BACK_PORT: process.env.BACK_PORT || 3000,
  BACK_HOST: process.env.BACK_HOST || 'localhost',

  DB_HOST: process.env.DB_HOST || 'localhost',
  DB_PORT: process.env.DB_PORT || 5432,
  DB_NAME: process.env.DB_NAME,
  DB_USERNAME: process.env.DB_USERNAME,
  DB_PASSWORD: process.env.DB_PASSWORD,
  CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY,
  CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET,
  CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME,
  JWT_SECRET: process.env.JWT_SECRET,
};
