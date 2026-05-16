import { createClient, type SupabaseClient } from '@supabase/supabase-js';

import { env } from '@lib/env';
import { logger } from '@lib/logger';

let client: SupabaseClient | null = null;

/**
 * Lazily-initialized Supabase client.
 * Returns `null` if env vars are missing — callers must handle gracefully.
 * This keeps Phase 1.0 scaffolds runnable without backend credentials.
 */
export function getSupabase(): SupabaseClient | null {
  if (client) return client;
  if (!env.supabaseUrl || !env.supabaseAnonKey) {
    logger.warn(
      'supabase',
      'Skipping client init — VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY not set',
    );
    return null;
  }
  client = createClient(env.supabaseUrl, env.supabaseAnonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
    global: {
      headers: { 'x-spynex-client': 'web' },
    },
  });
  return client;
}
