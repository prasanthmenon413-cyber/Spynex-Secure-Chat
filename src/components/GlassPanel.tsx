import { forwardRef, type HTMLAttributes } from 'react';

import { cn } from '@lib/cn';

interface GlassPanelProps extends HTMLAttributes<HTMLDivElement> {
  intensity?: 'subtle' | 'strong';
  glow?: boolean;
}

export const GlassPanel = forwardRef<HTMLDivElement, GlassPanelProps>(function GlassPanel(
  { className, intensity = 'subtle', glow = true, children, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cn(
        'relative rounded-3xl',
        intensity === 'subtle' ? 'glass' : 'glass-strong',
        glow && 'edge-glow',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
});
