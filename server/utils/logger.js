import fs from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const levels = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3
};

const levelNames = {
  0: 'DEBUG',
  1: 'INFO',
  2: 'WARN',
  3: 'ERROR'
};

const currentLevel = process.env.LOG_LEVEL ? levels[process.env.LOG_LEVEL] : levels.info;
const logToFile = process.env.LOG_TO_FILE === 'true' || true;

const logsDir = join(__dirname, '../../logs');
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

const getLogFileName = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return join(logsDir, `${year}-${month}-${day}.log`);
};

const formatDate = () => {
  return new Date().toISOString();
};

const formatMessage = (level, ...args) => {
  const timestamp = formatDate();
  const levelName = levelNames[level];
  const message = args.map(arg => {
    if (typeof arg === 'object') {
      return JSON.stringify(arg, null, 2);
    }
    return String(arg);
  }).join(' ');
  return `[${timestamp}] [${levelName}] ${message}\n`;
};

const writeToFile = (level, ...args) => {
  if (!logToFile) return;
  
  const logMessage = formatMessage(level, ...args);
  const logFile = getLogFileName();
  
  fs.appendFile(logFile, logMessage, (err) => {
    if (err) {
      console.error('Failed to write log to file:', err);
    }
  });
};

const logger = {
  debug: (...args) => {
    if (currentLevel <= levels.debug) {
      console.log(`[${formatDate()}] [DEBUG]`, ...args);
      writeToFile(levels.debug, ...args);
    }
  },
  info: (...args) => {
    if (currentLevel <= levels.info) {
      console.log(`[${formatDate()}] [INFO]`, ...args);
      writeToFile(levels.info, ...args);
    }
  },
  warn: (...args) => {
    if (currentLevel <= levels.warn) {
      console.warn(`[${formatDate()}] [WARN]`, ...args);
      writeToFile(levels.warn, ...args);
    }
  },
  error: (...args) => {
    if (currentLevel <= levels.error) {
      console.error(`[${formatDate()}] [ERROR]`, ...args);
      writeToFile(levels.error, ...args);
    }
  }
};

export default logger;
