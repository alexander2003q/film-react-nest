import { ConfigService } from '@nestjs/config';

export const configProvider = {
  provide: 'CONFIG',
  inject: [ConfigService],
  useFactory: createAppConfig,
};

export interface AppConfig {
  port: number;
  logger: LoggerType;
  database: AppConfigDatabase;
}

export interface AppConfigDatabase {
  driver: DatabaseDriver;
  url: string;
  host: string;
  port: number;
  username: string;
  password: string;
  name: string;
}

export type DatabaseDriver = 'mongodb' | 'postgres';
export type LoggerType = 'dev' | 'json' | 'tskv';

export function createAppConfig(configService: ConfigService): AppConfig {
  const port = Number(configService.get<string>('PORT', '3000'));
  const databasePort = Number(
    configService.get<string>('DATABASE_PORT', '5432'),
  );

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT must be an integer between 1 and 65535');
  }

  if (
    !Number.isInteger(databasePort) ||
    databasePort < 1 ||
    databasePort > 65535
  ) {
    throw new Error('DATABASE_PORT must be an integer between 1 and 65535');
  }

  const driver = parseDatabaseDriver(
    configService.get<string>('DATABASE_DRIVER', 'mongodb'),
  );
  const url = configService.get<string>(
    'DATABASE_URL',
    'mongodb://localhost:27017/prac',
  );
  const defaultHost =
    driver === 'postgres' && !url.includes('://') ? url : 'localhost';

  return {
    port,
    logger: parseLoggerType(configService.get<string>('LOGGER', 'dev')),
    database: {
      driver,
      url,
      host: configService.get<string>('DATABASE_HOST', defaultHost),
      port: databasePort,
      username: configService.get<string>('DATABASE_USERNAME', 'prac'),
      password: configService.get<string>('DATABASE_PASSWORD', 'prac'),
      name: configService.get<string>('DATABASE_NAME', 'prac'),
    },
  };
}

export function parseLoggerType(value: string): LoggerType {
  if (value !== 'dev' && value !== 'json' && value !== 'tskv') {
    throw new Error('LOGGER must be either "dev", "json" or "tskv"');
  }

  return value;
}

export function parseDatabaseDriver(value: string): DatabaseDriver {
  if (value !== 'mongodb' && value !== 'postgres') {
    throw new Error('DATABASE_DRIVER must be either "mongodb" or "postgres"');
  }

  return value;
}
