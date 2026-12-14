import { JsonLogger } from './json.logger';

describe('JsonLogger', () => {
  let logger: JsonLogger;

  beforeEach(() => {
    logger = new JsonLogger();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('formats a log entry as valid JSON with all supplied fields', () => {
    const formatted = logger.formatMessage('log', 'Application started', {
      port: 3000,
    });

    expect(JSON.parse(formatted)).toEqual({
      level: 'log',
      message: 'Application started',
      optionalParams: [{ port: 3000 }],
    });
  });

  it('writes log messages to console.log', () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation();

    logger.log('Ready', 'AppContext');

    expect(consoleSpy).toHaveBeenCalledWith(
      JSON.stringify({
        level: 'log',
        message: 'Ready',
        optionalParams: ['AppContext'],
      }),
    );
  });

  it('writes errors and warnings to their matching console methods', () => {
    const errorSpy = jest.spyOn(console, 'error').mockImplementation();
    const warnSpy = jest.spyOn(console, 'warn').mockImplementation();

    logger.error('Database unavailable');
    logger.warn('Retrying');

    expect(errorSpy).toHaveBeenCalledWith(
      logger.formatMessage('error', 'Database unavailable'),
    );
    expect(warnSpy).toHaveBeenCalledWith(
      logger.formatMessage('warn', 'Retrying'),
    );
  });
});
