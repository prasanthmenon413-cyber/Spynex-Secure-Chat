import { Link } from 'react-router-dom';

import { GlassPanel, NeonButton, StatusPill } from '@components';

export function OnboardingPage() {
  return (
    <section className="grid min-h-full place-items-center py-12 tablet:py-20">
      <GlassPanel className="w-full max-w-2xl p-6 tablet:p-8">
        <div className="flex flex-col gap-6">
          <StatusPill>Onboarding route</StatusPill>
          <div className="space-y-3">
            <h1 className="text-heading-2 font-semibold text-text-primary">
              Device identity starts here.
            </h1>
            <p className="text-body text-text-secondary">
              This route is isolated from authentication assumptions so future key generation,
              recovery, and device linking flows can be added without reshaping the app shell.
            </p>
          </div>
          <Link to="/app">
            <NeonButton size="lg">Continue to shell</NeonButton>
          </Link>
        </div>
      </GlassPanel>
    </section>
  );
}
