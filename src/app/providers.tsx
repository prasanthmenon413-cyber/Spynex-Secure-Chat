import { type PropsWithChildren } from 'react';

/**
 * Global providers placeholder. Future phases will wrap children in:
 * - QueryProvider
 * - AuthProvider (Supabase)
 * - DexieProvider
 * - ZegoCallProvider
 *
 * Keep this thin and tree-shakeable.
 */
export function Providers({ children }: PropsWithChildren) {
  return <>{children}</>;
}
