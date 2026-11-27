import { ConfigService } from '@nestjs/config';
import { SequelizeModuleOptions } from '@nestjs/sequelize';
import { DBConfig } from '../types/db.interface';

export const dbConfig = (config: ConfigService): SequelizeModuleOptions => {
  const env = config.get<string>('NODE_ENV');
  const p = env === 'production' ? 'PROD' : env === 'test' ? 'TEST' : 'DEV';
  const ssl = config.get<string>(`${p}_DB_SSL`) === 'true';

  return {
    dialect: 'postgres',
    host: config.get<string>(`${p}_DB_HOST`),
    port: Number(config.get<string>(`${p}_DB_PORT`)),
    username: config.get<string>(`${p}_DB_USER`),
    password: config.get<string>(`${p}_DB_PASSWORD`),
    database: config.get<string>(`${p}_DB_NAME`),
    autoLoadModels: true,
    synchronize: false,
    logging: env === 'production' ? false : console.log,
    dialectOptions: ssl
      ? { ssl: { require: true, rejectUnauthorized: false } }
      : {},
  } as DBConfig;
};
