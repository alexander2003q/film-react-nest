import { TSKVLogger } from './tskv.logger';

describe('TskvLogger', () => {
  let logger: TSKVLogger;

  beforeEach(() => {
    logger = new TSKVLogger();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('formats a flat tab-separated key-value record', () => {
    expect(logger.formatMessage('log', 'Ready', { port: 3000 })).toBe(
      'level=log\tmessage=Ready\toptionalParams=[{"port":3000}]',
    );
  });

  it('escapes tabs, newlines and backslashes in values', () => {
    expect(logger.formatMessage('warn', 'first\tsecond\nthird\\last')).toBe(
      'level=warn\tmessage=first\\tsecond\\nthird\\\\last\toptionalParams=[]',
    );
  });

  it('writes messages through the console method matching their level', () => {
    const debugSpy = jest.spyOn(console, 'debug').mockImplementation();
    const errorSpy = jest.spyOn(console, 'error').mockImplementation();

    logger.debug('Query completed');
    logger.fatal('Application stopped');

    expect(debugSpy).toHaveBeenCalledWith(
      logger.formatMessage('debug', 'Query completed'),
    );
    expect(errorSpy).toHaveBeenCalledWith(
      logger.formatMessage('fatal', 'Application stopped'),
    );
  });
});
