import { useEffect } from 'react';

import { useUiStore } from '@stores/uiStore';

/**
 * Boots the dark AMOLED theme and wires reduced-motion preference into the UI store.
 * Idempotent across StrictMode double-invocation.
 */
export function useThemeBoot(): void {
  const setReducedMotion = useUiStore((s) => s.setReducedMotion);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('dark');
    root.dataset['theme'] = 'qyvex-dark';
    root.style.colorScheme = 'dark';

    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mql.matches);
    sync();
    mql.addEventListener('change', sync);
    return () => mql.removeEventListener('change', sync);
  }, [setReducedMotion]);
}
