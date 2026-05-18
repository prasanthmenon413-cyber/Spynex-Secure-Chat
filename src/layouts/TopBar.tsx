import { Brand, StatusPill } from '@components';
import { env } from '@lib/env';

export function TopBar() {
  return (
    <header className="sticky top-0 z-30 w-full safe-pt">
      <div className="glass safe-px border-b border-border/10">
        <div className="mx-auto flex h-16 w-full max-w-screen-2xl items-center justify-between">
          <Brand size="md" />
          <div className="hidden items-center gap-3 tablet:flex">
            <StatusPill>Private routing</StatusPill>
            <span className="font-mono text-[10px] uppercase tracking-brand text-text-muted">
              v{env.appVersion}
            </span>
          </div>
        </div>
      </div>
      <div className="hairline" />
    </header>
  );
}
