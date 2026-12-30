// After building the three packages, run tsc -p tests/types with TypeScript 5+.
import { ClientLogger, logger as clientLogger } from '@cdm-logger/client';
import { getLoggerOptions, type CdmLogger } from '@cdm-logger/core';
import { ConsoleLogger, FileLogger, type IConsoleLoggerSettings } from '@cdm-logger/server';

const settings: IConsoleLoggerSettings = { mode: 'short' };
const logger: CdmLogger.ILogger = ConsoleLogger.create('test', settings);
logger.info('test');

// With skipLibCheck an unresolved declaration can silently turn these exports into any.
// @ts-expect-error Unsupported console mode
const badSettings: IConsoleLoggerSettings = { mode: 'invalid-mode' };
// @ts-expect-error A logger class is not a symbol
const badValue: symbol = ConsoleLogger;
// @ts-expect-error A logger name must be a string
getLoggerOptions(123);
// @ts-expect-error Unsupported client log level
ClientLogger.create('test', { level: 'invalid-level' });
// @ts-expect-error Logger instances must keep their core type
const badConsole: symbol = ConsoleLogger.create('test');
// @ts-expect-error Logger instances must keep their core type
const badFile: symbol = FileLogger.create('test', { logPath: '.' });
// @ts-expect-error Logger instances must keep their core type
const badClient: symbol = clientLogger;
