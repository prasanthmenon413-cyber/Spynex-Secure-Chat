import { forwardRef, type HTMLAttributes } from 'react';

import { cn } from '@lib/cn';

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  intensity?: 'subtle' | 'strong';
  glow?: boolean;
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  function GlassCard(
    { className, intensity = 'subtle', glow = true, children, ...rest },
    ref,
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          'relative rounded-2xl',
          intensity === 'subtle' ? 'glass' : 'glass-strong',
          glow && 'edge-glow',
          className,
        )}
        {...rest}
      >
        {children}
      </div>
    );
  },
);
