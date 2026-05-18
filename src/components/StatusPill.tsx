import { type HTMLAttributes } from 'react';

import { cn } from '@lib/cn';

interface StatusPillProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: 'accent' | 'muted';
}

export function StatusPill({ className, tone = 'accent', children, ...rest }: StatusPillProps) {
  return (
    <span
      className={cn(
        'inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-brand',
        tone === 'accent'
          ? 'border-accent/30 bg-accent/10 text-accent shadow-glow-sm'
          : 'border-border/10 bg-border/[0.03] text-text-muted',
        className,
      )}
      {...rest}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current shadow-glow-sm" />
      {children}
    </span>
  );
}
