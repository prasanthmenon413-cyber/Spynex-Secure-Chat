import { type PropsWithChildren } from 'react';

import { AmbientBackdrop, ResponsiveFrame, TopBar } from '@layouts';

export function AppShell({ children }: PropsWithChildren) {
  return (
    <div className="app-height relative isolate flex w-full flex-col overflow-hidden bg-background">
      <AmbientBackdrop />
      <TopBar />
      <ResponsiveFrame>{children}</ResponsiveFrame>
    </div>
  );
}
