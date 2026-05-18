import { motion } from 'framer-motion';

import { cinematicEase } from '@animations';
import { cn } from '@lib/cn';

interface LoadingStateProps {
  label: string;
  className?: string;
}

export function LoadingState({ label, className }: LoadingStateProps) {
  return (
    <div
      className={cn(
        'flex min-h-48 flex-col items-center justify-center gap-4 text-center',
        className,
      )}
      role="status"
      aria-live="polite"
    >
      <motion.div
        className="h-12 w-12 rounded-2xl border border-accent/30 bg-accent/10 shadow-glow-md"
        animate={{ rotate: 360, scale: [1, 1.08, 1] }}
        transition={{ duration: 1.6, ease: cinematicEase, repeat: Infinity }}
      />
      <p className="text-body-sm text-text-secondary">{label}</p>
    </div>
  );
}
