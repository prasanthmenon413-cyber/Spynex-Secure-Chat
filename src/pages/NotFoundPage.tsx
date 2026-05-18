import { Link } from 'react-router-dom';

import { Brand, GlassPanel, NeonButton } from '@components';

export function NotFoundPage() {
  return (
    <section className="grid min-h-full place-items-center py-16">
      <GlassPanel className="flex max-w-md flex-col items-center gap-6 p-8 text-center">
        <Brand size="md" />
        <p className="font-mono text-xs uppercase tracking-brand text-accent">404 · signal lost</p>
        <h1 className="text-heading-3 font-semibold text-text-primary">
          This secure channel does not exist.
        </h1>
        <p className="text-body-sm text-text-secondary">
          The route you requested is outside the current QYVEX route graph.
        </p>
        <Link to="/" className="no-tap-highlight">
          <NeonButton>Return home</NeonButton>
        </Link>
      </GlassPanel>
    </section>
  );
}
