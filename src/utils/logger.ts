// src/utils/logger.ts
import { createLogger, format, transports } from 'winston';
import * as fs from 'fs';

// Ensure logs directory exists
if (!fs.existsSync('logs')) fs.mkdirSync('logs', { recursive: true });

const { combine, timestamp, printf, colorize, errors } = format;

// ─── Custom log format ────────────────────────────────────────────────────────
const logFormat = printf(({ level, message, timestamp, stack }) => {
  return `${timestamp} [${level.toUpperCase().padEnd(5)}] ${stack || message}`;
});

// ─── Console format (coloured) ───────────────────────────────────────────────
const consoleFormat = printf(({ level, message, timestamp, stack }) => {
  const lvl = level.toUpperCase().padEnd(5);
  return `${timestamp} [${lvl}] ${stack || message}`;
});

// ─── Winston logger instance ─────────────────────────────────────────────────
export const logger = createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: combine(
    timestamp({ format: 'YYYY-MM-DD HH:mm:ss.SSS' }),
    errors({ stack: true }),
    logFormat
  ),
  transports: [
    new transports.Console({
      format: combine(
        colorize({ all: true }),
        timestamp({ format: 'YYYY-MM-DD HH:mm:ss.SSS' }),
        errors({ stack: true }),
        consoleFormat
      )
    }),
    new transports.File({ filename: 'logs/combined.log' }),
    new transports.File({ filename: 'logs/error.log', level: 'error' })
  ]
});

// ─── Retry-safe async log helper ─────────────────────────────────────────────
export async function safeLog(level: string, msg: string): Promise<void> {
  try {
    logger.log(level, msg);
  } catch (e) {
    console.error('[SafeLog Fallback]', e);
  }
}

// ─── Action log helpers (human-readable) ─────────────────────────────────────
export async function logAction(action: string, target: string, pageName: string = ''): Promise<void> {
  const prefix = pageName ? `[${pageName}]` : '';
  await safeLog('info', `${prefix} ▶ ${action} → ${target}`);
}

export async function logSuccess(action: string, target: string, pageName: string = ''): Promise<void> {
  const prefix = pageName ? `[${pageName}]` : '';
  await safeLog('info', `${prefix} ✅ ${action} → ${target}`);
}

export async function logValidation(assertion: string, target: string, pageName: string = ''): Promise<void> {
  const prefix = pageName ? `[${pageName}]` : '';
  await safeLog('info', `${prefix} 🔍 Validate: ${assertion} → ${target}`);
}

export async function logError(action: string, target: string, error: any, pageName: string = ''): Promise<void> {
  const prefix = pageName ? `[${pageName}]` : '';
  await safeLog('error', `${prefix} ❌ FAILED: ${action} → ${target} | ${error?.message || error}`);
}
