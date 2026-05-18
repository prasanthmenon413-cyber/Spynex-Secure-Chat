import { GlassPanel, StatusPill } from '@components';
import { useViewport } from '@hooks';

export function AppDashboardPage() {
  const viewport = useViewport();

  return (
    <section className="grid min-h-full gap-4 py-6 tablet:grid-cols-[minmax(18rem,0.8fr)_minmax(0,1.2fr)] tablet:gap-5 desktop:grid-cols-[22rem_minmax(0,1fr)] desktop:py-8">
      <GlassPanel className="min-h-[18rem] p-5 tablet:min-h-[calc(100dvh-10rem)]">
        <div className="flex h-full flex-col gap-4">
          <StatusPill>Adaptive navigation</StatusPill>
          <div>
            <h1 className="text-heading-3 font-semibold text-text-primary">Conversation rail</h1>
            <p className="mt-2 text-body-sm text-text-secondary">
              Mobile uses bottom navigation. Tablet keeps split layout ready. Desktop promotes the
              persistent sidebar.
            </p>
          </div>
        </div>
      </GlassPanel>
      <GlassPanel className="min-h-[24rem] p-5 tablet:min-h-[calc(100dvh-10rem)]">
        <div className="flex h-full flex-col gap-4">
          <StatusPill tone="muted">{viewport.formFactor} viewport</StatusPill>
          <div>
            <h2 className="text-heading-3 font-semibold text-text-primary">Secure thread canvas</h2>
            <p className="mt-2 max-w-2xl text-body-sm text-text-secondary">
              Messaging surfaces are intentionally empty until encrypted domain data exists. Layout,
              motion, safe areas, and storage boundaries are already prepared for production flows.
            </p>
          </div>
        </div>
      </GlassPanel>
    </section>
  );
}
