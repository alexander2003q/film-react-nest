import { Injectable } from '@nestjs/common';
import { LogLevel, StructuredLogger } from './structured.logger';

@Injectable()
export class TSKVLogger extends StructuredLogger {
  formatMessage(
    level: LogLevel,
    message: unknown,
    ...optionalParams: unknown[]
  ): string {
    return [
      ['level', level],
      ['message', message],
      ['optionalParams', optionalParams],
    ]
      .map(([key, value]) => `${key}=${escapeTskvValue(value)}`)
      .join('\t');
  }
}

function escapeTskvValue(value: unknown): string {
  return serializeValue(value)
    .replaceAll('\\', '\\\\')
    .replaceAll('\t', '\\t')
    .replaceAll('\n', '\\n')
    .replaceAll('\r', '\\r');
}

function serializeValue(value: unknown): string {
  if (typeof value === 'string') {
    return value;
  }

  if (typeof value === 'bigint') {
    return value.toString();
  }

  if (value instanceof Error) {
    return value.stack ?? value.message;
  }

  const serialized = JSON.stringify(value);
  return serialized ?? String(value);
}
