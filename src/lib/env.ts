/**
 * Typed accessor for Vite client env vars.
 * Throws on missing values in production builds.
 */
type AppEnv = 'development' | 'staging' | 'production';

interface SpynexEnv {
  supabaseUrl: string;
  supabaseAnonKey: string;
  appName: string;
  appEnv: AppEnv;
}

function read(key: keyof ImportMetaEnv): string {
  const value: unknown = import.meta.env[key];
  return typeof value === 'string' ? value : '';
}

function requireValue(key: keyof ImportMetaEnv, fallback = ''): string {
  const value = read(key);
  if (!value) {
    if (import.meta.env.PROD) {
      throw new Error(`SPYNEX env: missing required value for ${String(key)}`);
    }
    return fallback;
  }
  return value;
}

export const env: SpynexEnv = {
  supabaseUrl: requireValue('VITE_SUPABASE_URL'),
  supabaseAnonKey: requireValue('VITE_SUPABASE_ANON_KEY'),
  appName: read('VITE_APP_NAME') || 'SPYNEX',
  appEnv: (read('VITE_APP_ENV') as AppEnv) || 'development',
};

export const isProd = env.appEnv === 'production';
export const isDev = env.appEnv === 'development';
