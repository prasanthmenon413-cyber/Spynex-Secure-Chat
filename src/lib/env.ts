export type AppEnv = 'development' | 'staging' | 'production';

interface QyvexEnv {
  appName: string;
  appEnv: AppEnv;
  appVersion: string;
  databaseName: string;
  enableDebugPanel: boolean;
}

function read(key: keyof ImportMetaEnv): string {
  const envRecord: Record<string, string | boolean | undefined> = import.meta.env;
  const value = envRecord[key];
  return typeof value === 'string' ? value : '';
}

function readBoolean(key: keyof ImportMetaEnv): boolean {
  return read(key) === 'true';
}

function readAppEnv(): AppEnv {
  const value = read('VITE_APP_ENV');
  if (value === 'production' || value === 'staging') return value;
  return 'development';
}

export const env: QyvexEnv = {
  appName: read('VITE_APP_NAME') || 'QYVEX',
  appEnv: readAppEnv(),
  appVersion: read('VITE_APP_VERSION') || '0.1.0',
  databaseName: read('VITE_QYVEX_DATABASE_NAME') || 'qyvex-local',
  enableDebugPanel: readBoolean('VITE_QYVEX_ENABLE_DEBUG_PANEL'),
};

export const isProd = env.appEnv === 'production';
export const isDev = env.appEnv === 'development';
