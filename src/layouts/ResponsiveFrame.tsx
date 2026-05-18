import { type PropsWithChildren } from 'react';

import { BottomNavigation } from './BottomNavigation';
import { SidebarNav } from './SidebarNav';

export function ResponsiveFrame({ children }: PropsWithChildren) {
  return (
    <div className="relative z-10 flex min-h-0 flex-1">
      <SidebarNav />
      <main className="safe-px min-w-0 flex-1 overflow-y-auto pb-28 tablet:pb-10 desktop:pb-10">
        <div className="mx-auto h-full w-full max-w-screen-2xl">{children}</div>
      </main>
      <BottomNavigation />
    </div>
  );
}
