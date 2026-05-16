import { Brand } from '@ui/Brand';
import { StatusPill } from '@ui/StatusPill';

export function TopBar() {
  return (
    <header className="sticky top-0 z-30 w-full">
      <div className="glass safe-px border-b border-white/[0.06]">
        <div className="mx-auto flex h-16 w-full max-w-screen-2xl items-center justify-between">
          <Brand size="md" />
          <div className="hidden items-center gap-3 md:flex">
            <StatusPill tone="spynex">Secure channel</StatusPill>
            <span className="font-mono text-[10px] uppercase tracking-brand text-white/40">
              v0.1.0
            </span>
          </div>
        </div>
      </div>
      <div className="hairline" />
    </header>
  );
}
