import { Link } from 'react-router-dom';

import { Brand } from '@ui/Brand';
import { NeonButton } from '@ui/NeonButton';

export function NotFoundRoute() {
  return (
    <section className="grid h-full w-full place-items-center py-24">
      <div className="flex flex-col items-center gap-6 text-center">
        <Brand size="md" />
        <p className="font-mono text-xs uppercase tracking-brand text-spynex">
          404 · signal lost
        </p>
        <h1 className="text-balance text-3xl font-semibold tracking-tight text-white md:text-5xl">
          This channel does not exist.
        </h1>
        <p className="max-w-md text-sm text-white/60">
          The route you requested was never broadcast on this network.
        </p>
        <Link to="/" className="no-tap-highlight">
          <NeonButton>Return to console</NeonButton>
        </Link>
      </div>
    </section>
  );
}
