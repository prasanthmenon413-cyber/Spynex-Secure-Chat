import { type PropsWithChildren } from 'react';

import { cn } from '@lib/cn';

interface StatusPillProps {
  tone?: 'spynex' | 'neutral' | 'warn';
  className?: string;
}

const TONES: Record<NonNullable<StatusPillProps['tone']>, string> = {
  spynex:
    'ring-spynex/40 text-spynex bg-spynex/[0.06] shadow-glow-sm',
  neutral: 'ring-white/10 text-white/70 bg-white/[0.03]',
  warn: 'ring-amber-400/30 text-amber-300 bg-amber-400/[0.06]',
};

export function StatusPill({
  tone = 'spynex',
  className,
  children,
}: PropsWithChildren<StatusPillProps>) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-brand ring-1 ring-inset',
        TONES[tone],
        className,
      )}
    >
      <span className="relative inline-flex h-1.5 w-1.5">
        <span className="absolute inset-0 animate-pulse-glow rounded-full bg-spynex" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-spynex" />
      </span>
      {children}
    </span>
  );
}
