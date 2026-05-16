import { type HTMLAttributes } from 'react';

import iconPng from '@assets/logo/spynex-icon.png';
import wordmarkPng from '@assets/logo/spynex-wordmark.png';
import { cn } from '@lib/cn';

type BrandSize = 'sm' | 'md' | 'lg' | 'xl';

interface BrandProps extends HTMLAttributes<HTMLDivElement> {
  size?: BrandSize;
  showWordmark?: boolean;
}

const ICON_SIZES: Record<BrandSize, string> = {
  sm: 'h-6 w-6',
  md: 'h-8 w-8',
  lg: 'h-10 w-10',
  xl: 'h-14 w-14',
};

const WORDMARK_SIZES: Record<BrandSize, string> = {
  sm: 'h-4',
  md: 'h-5',
  lg: 'h-7',
  xl: 'h-10',
};

/**
 * SPYNEX brand lockup.
 * Uses PNG assets ONLY (per brand rules) — never SVG.
 * Preserves emerald edge glow + brand letter-spacing.
 */
export function Brand({
  size = 'md',
  showWordmark = true,
  className,
  ...rest
}: BrandProps) {
  return (
    <div
      className={cn('inline-flex items-center gap-3 select-none', className)}
      {...rest}
    >
      <span
        className={cn(
          'relative inline-flex items-center justify-center rounded-2xl bg-ink-200/80 shadow-glow-md ring-1 ring-spynex/40 backdrop-blur',
          ICON_SIZES[size],
        )}
      >
        <img
          src={iconPng}
          alt="SPYNEX"
          draggable={false}
          className="h-[78%] w-[78%] object-contain drop-shadow-[0_0_8px_rgba(0,230,138,0.65)]"
        />
      </span>
      {showWordmark && (
        <img
          src={wordmarkPng}
          alt="SPYNEX"
          draggable={false}
          className={cn(
            'object-contain tracking-brand drop-shadow-[0_0_10px_rgba(0,230,138,0.45)]',
            WORDMARK_SIZES[size],
          )}
        />
      )}
    </div>
  );
}
