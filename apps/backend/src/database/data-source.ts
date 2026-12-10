import 'dotenv/config';
import { DataSource } from 'typeorm';

const compiled = __filename.endsWith('.js');

export default new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  entities: compiled ? ['dist/**/*.entity.js'] : ['src/**/*.entity.ts'],
  migrations: compiled
    ? ['dist/database/migrations/*.js']
    : ['src/database/migrations/*.ts'],
  synchronize: false,
});
