import { type PropsWithChildren } from 'react';

import { AmbientGlow } from '@ui/AmbientGlow';
import { TopBar } from '@ui/TopBar';

export function AppShell({ children }: PropsWithChildren) {
  return (
    <div className="relative isolate flex min-h-dvh w-full flex-col overflow-hidden bg-ink-0">
      <AmbientGlow />
      <TopBar />
      <main className="relative z-10 flex-1 safe-px">
        <div className="mx-auto h-full w-full max-w-screen-2xl">{children}</div>
      </main>
    </div>
  );
}
