import { type PropsWithChildren } from 'react';

import { ErrorBoundary } from './ErrorBoundary';

export function Providers({ children }: PropsWithChildren) {
  return <ErrorBoundary>{children}</ErrorBoundary>;
}
