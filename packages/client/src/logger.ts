import { ClientLogger } from './client-logger';
import { LoggerLevel } from './interfaces';
import { CdmLogger, getEnvironment } from '@cdm-logger/core';

const env = getEnvironment(); 
const appName = env?.APP_NAME || 'FullStack';
const logLevel: LoggerLevel = (env?.LOG_LEVEL as LoggerLevel) || 'info';
const logger: CdmLogger.ILogger = ClientLogger.create(appName, { level: logLevel });

export { logger, getEnvironment };