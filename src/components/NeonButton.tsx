import { forwardRef, type ButtonHTMLAttributes } from 'react';

import { cn } from '@lib/cn';

type NeonButtonVariant = 'solid' | 'ghost' | 'outline';
type NeonButtonSize = 'sm' | 'md' | 'lg';

interface NeonButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: NeonButtonVariant;
  size?: NeonButtonSize;
}

const variantClasses: Record<NeonButtonVariant, string> = {
  solid: 'bg-accent text-text-inverse shadow-glow-md hover:bg-accent-soft hover:shadow-glow-lg',
  ghost:
    'bg-border/[0.03] text-text-primary ring-1 ring-inset ring-border/10 hover:bg-border/[0.06] hover:ring-accent/40',
  outline:
    'bg-transparent text-accent shadow-glow-sm ring-1 ring-accent/60 hover:bg-accent/10 hover:ring-accent',
};

const sizeClasses: Record<NeonButtonSize, string> = {
  sm: 'h-10 px-4 text-xs',
  md: 'h-11 px-5 text-sm',
  lg: 'h-[3.25rem] px-7 text-sm',
};

export const NeonButton = forwardRef<HTMLButtonElement, NeonButtonProps>(function NeonButton(
  { className, variant = 'solid', size = 'md', type = 'button', children, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(
        'group relative inline-flex touch-target select-none items-center justify-center gap-2 rounded-2xl font-semibold uppercase tracking-brand transition-all duration-250 ease-cinematic no-tap-highlight gpu disabled:cursor-not-allowed disabled:opacity-50',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...rest}
    >
      <span className="pointer-events-none absolute inset-0 rounded-2xl bg-[linear-gradient(180deg,rgba(255,255,255,0.13),rgba(255,255,255,0)_45%)] opacity-70 transition-opacity duration-250 group-hover:opacity-100" />
      <span className="relative">{children}</span>
    </button>
  );
});
