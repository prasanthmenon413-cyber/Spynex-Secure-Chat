import { GlassPanel, StatusPill } from '@components';

export function QvexModePage() {
  return (
    <section className="grid min-h-full place-items-center py-12">
      <GlassPanel className="w-full max-w-xl p-6 text-center tablet:p-8">
        <div className="flex flex-col items-center gap-5">
          <StatusPill>Hidden QVEX route</StatusPill>
          <div className="space-y-3">
            <h1 className="text-heading-2 font-semibold text-text-primary">Quiet mode boundary</h1>
            <p className="text-body-sm text-text-secondary">
              Reserved for future private-mode flows with a dedicated route boundary and no coupling
              to the primary messenger shell.
            </p>
          </div>
        </div>
      </GlassPanel>
    </section>
  );
}
