import { type HTMLAttributes } from 'react';

import iconPng from '@assets/logo/qyvex-icon.png';
import wordmarkPng from '@assets/logo/qyvex-wordmark.png';
import { cn } from '@lib/cn';

type BrandSize = 'sm' | 'md' | 'lg' | 'xl';

interface BrandProps extends HTMLAttributes<HTMLDivElement> {
  size?: BrandSize;
  showWordmark?: boolean;
}

const iconSizes: Record<BrandSize, string> = {
  sm: 'h-6 w-6',
  md: 'h-8 w-8',
  lg: 'h-11 w-11',
  xl: 'h-14 w-14',
};

const wordmarkSizes: Record<BrandSize, string> = {
  sm: 'h-4',
  md: 'h-5',
  lg: 'h-7',
  xl: 'h-10',
};

export function Brand({ size = 'md', showWordmark = true, className, ...rest }: BrandProps) {
  return (
    <div className={cn('inline-flex select-none items-center gap-3', className)} {...rest}>
      <span
        className={cn(
          'relative inline-flex items-center justify-center rounded-2xl bg-surface-elevated/90 shadow-glow-md ring-1 ring-accent/35 backdrop-blur',
          iconSizes[size],
        )}
      >
        <img
          src={iconPng}
          alt="QYVEX"
          draggable={false}
          className="h-[78%] w-[78%] object-contain drop-shadow-[0_0_10px_rgba(0,229,255,0.68)]"
        />
      </span>
      {showWordmark && (
        <img
          src={wordmarkPng}
          alt="QYVEX"
          draggable={false}
          className={cn(
            'object-contain drop-shadow-[0_0_12px_rgba(0,229,255,0.42)]',
            wordmarkSizes[size],
          )}
        />
      )}
    </div>
  );
}
