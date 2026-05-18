import { GlassPanel, StatusPill } from '@components';
import { env } from '@lib/env';

export function SettingsPage() {
  return (
    <section className="py-6 tablet:py-8">
      <GlassPanel className="mx-auto max-w-3xl p-6 tablet:p-8">
        <div className="space-y-6">
          <StatusPill>Environment architecture</StatusPill>
          <div>
            <h1 className="text-heading-3 font-semibold text-text-primary">
              Runtime configuration
            </h1>
            <p className="mt-2 text-body-sm text-text-secondary">
              Client-safe environment variables are centralized and typed for future deployment
              channels.
            </p>
          </div>
          <dl className="grid gap-3 text-body-sm tablet:grid-cols-2">
            <div className="rounded-2xl border border-border/10 bg-border/[0.03] p-4">
              <dt className="text-text-muted">App</dt>
              <dd className="mt-1 font-medium text-text-primary">{env.appName}</dd>
            </div>
            <div className="rounded-2xl border border-border/10 bg-border/[0.03] p-4">
              <dt className="text-text-muted">Environment</dt>
              <dd className="mt-1 font-medium text-text-primary">{env.appEnv}</dd>
            </div>
          </dl>
        </div>
      </GlassPanel>
    </section>
  );
}
