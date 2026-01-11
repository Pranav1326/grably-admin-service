import { config } from 'dotenv';

config();

export const env = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: parseInt(process.env.PORT || '5004'),
  HOST: process.env.HOST || 'localhost',
  AUTH_SERVICE_URL: process.env.AUTH_SERVICE_URL || 'http://localhost:5001',
  SERVICE_SECRET_TOKEN: process.env.SERVICE_SECRET_TOKEN || 'your-super-secret-service-token-change-in-production',
  JWT_SECRET: process.env.JWT_SECRET || '',
};