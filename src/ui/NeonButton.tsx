import { forwardRef, type ButtonHTMLAttributes } from 'react';

import { cn } from '@lib/cn';

type NeonVariant = 'solid' | 'ghost' | 'outline';
type NeonSize = 'sm' | 'md' | 'lg';

interface NeonButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: NeonVariant;
  size?: NeonSize;
}

const VARIANT_CLASSES: Record<NeonVariant, string> = {
  solid:
    'bg-spynex text-ink-0 hover:bg-spynex-glow shadow-glow-md hover:shadow-glow-lg',
  ghost:
    'bg-white/[0.03] text-white hover:bg-white/[0.06] ring-1 ring-inset ring-white/10 hover:ring-spynex/40',
  outline:
    'bg-transparent text-spynex ring-1 ring-spynex/60 hover:bg-spynex/10 hover:ring-spynex shadow-glow-sm',
};

const SIZE_CLASSES: Record<NeonSize, string> = {
  sm: 'h-9 px-4 text-xs',
  md: 'h-11 px-5 text-sm',
  lg: 'h-13 px-7 text-sm',
};

export const NeonButton = forwardRef<HTMLButtonElement, NeonButtonProps>(
  function NeonButton(
    { className, variant = 'solid', size = 'md', type = 'button', children, ...rest },
    ref,
  ) {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          'group relative inline-flex select-none items-center justify-center gap-2 rounded-xl font-medium uppercase tracking-brand transition-all duration-250 ease-cinematic no-tap-highlight gpu disabled:cursor-not-allowed disabled:opacity-50',
          VARIANT_CLASSES[variant],
          SIZE_CLASSES[size],
          className,
        )}
        {...rest}
      >
        <span className="pointer-events-none absolute inset-0 rounded-xl bg-[linear-gradient(180deg,rgba(255,255,255,0.10),rgba(255,255,255,0)_45%)] opacity-70 transition-opacity duration-250 group-hover:opacity-100" />
        <span className="relative">{children}</span>
      </button>
    );
  },
);
