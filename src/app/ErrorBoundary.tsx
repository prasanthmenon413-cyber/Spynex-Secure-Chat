import { Component, type ErrorInfo, type ReactNode } from 'react';

import { Brand, GlassPanel, NeonButton } from '@components';
import { logger } from '@lib/logger';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    logger.error('error-boundary', error.message, info.componentStack ?? '');
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="grid min-h-dvh place-items-center bg-background p-6 text-text-primary">
        <GlassPanel className="flex max-w-md flex-col items-center gap-6 p-8 text-center">
          <Brand size="md" />
          <div className="space-y-2">
            <h1 className="text-heading-3 font-semibold">Secure shell interrupted</h1>
            <p className="text-body-sm text-text-secondary">
              QYVEX could not complete this render cycle safely.
            </p>
          </div>
          <NeonButton onClick={() => window.location.reload()}>Restart app</NeonButton>
        </GlassPanel>
      </div>
    );
  }
}
