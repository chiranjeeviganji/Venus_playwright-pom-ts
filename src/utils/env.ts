import path from 'path';
import { readFileSync, existsSync } from 'fs';

export type EnvConfig = {
  name: string;
  baseUrl: string;
};

export function getEnvConfig(): EnvConfig {
  const env = (process.env.ENV || 'uat').toLowerCase();
  const file = path.resolve(__dirname, '..', 'configs', `${env}.json`);
  if (!existsSync(file)) {
    throw new Error(`Environment config not found: ${file} (ENV=${env})`);
  }
  const raw = readFileSync(file, 'utf8');
  return JSON.parse(raw) as EnvConfig;
}
