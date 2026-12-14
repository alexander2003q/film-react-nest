import { LoggerService } from '@nestjs/common';
import { LoggerType } from '../app.config.provider';
import { DevLogger } from './dev.logger';
import { JsonLogger } from './json.logger';
import { TSKVLogger } from './tskv.logger';

export function createLogger(type: LoggerType): LoggerService {
  switch (type) {
    case 'json':
      return new JsonLogger();
    case 'tskv':
      return new TSKVLogger();
    case 'dev':
      return new DevLogger();
  }
}
