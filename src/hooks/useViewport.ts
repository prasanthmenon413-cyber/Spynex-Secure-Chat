import { useEffect } from 'react';

import { useDeviceStore } from '@stores/deviceStore';

export function useViewport() {
  const viewport = useDeviceStore((state) => state.viewport);
  const updateViewport = useDeviceStore((state) => state.updateViewport);

  useEffect(() => {
    updateViewport();
    window.addEventListener('resize', updateViewport, { passive: true });
    window.addEventListener('orientationchange', updateViewport, { passive: true });
    return () => {
      window.removeEventListener('resize', updateViewport);
      window.removeEventListener('orientationchange', updateViewport);
    };
  }, [updateViewport]);

  return viewport;
}
