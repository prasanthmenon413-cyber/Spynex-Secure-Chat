import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

import { listContainerVariants, listItemVariants, pageTransition } from '@animations';
import { Brand, GlassPanel, NeonButton, StatusPill } from '@components';

const foundationAreas = [
  'Onboarding',
  'Encrypted messaging shell',
  'Device state',
  'Local ciphertext cache',
] as const;

export function HomePage() {
  return (
    <section className="grid min-h-full place-items-center py-12 tablet:py-20 desktop:py-24">
      <div className="grid w-full grid-cols-1 items-center gap-10 desktop:grid-cols-12">
        <div className="desktop:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-7"
          >
            <StatusPill>Secure foundation online</StatusPill>
            <Brand size="xl" className="hidden tablet:flex" />
            <Brand size="lg" className="tablet:hidden" />
            <div className="space-y-5">
              <h1 className="max-w-4xl text-heading-1 font-semibold text-text-primary">
                Private messaging infrastructure with no visual noise.
              </h1>
              <p className="max-w-2xl text-body text-text-secondary">
                QYVEX is structured as a dark-only, mobile-first secure messenger foundation with
                installable PWA support, responsive shells, local-first storage, and reusable system
                primitives.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link to="/onboarding">
                <NeonButton size="lg">Begin secure setup</NeonButton>
              </Link>
              <Link to="/app">
                <NeonButton size="lg" variant="ghost">
                  Open app shell
                </NeonButton>
              </Link>
            </div>
          </motion.div>
        </div>

        <motion.div
          variants={listContainerVariants}
          initial="initial"
          animate="animate"
          transition={pageTransition}
          className="grid grid-cols-1 gap-4 tablet:grid-cols-2 desktop:col-span-5 desktop:grid-cols-1 wide:grid-cols-2"
        >
          {foundationAreas.map((area) => (
            <motion.div key={area} variants={listItemVariants}>
              <GlassPanel className="p-5">
                <div className="mb-4 h-1 w-10 rounded-full bg-accent shadow-glow-sm" />
                <h2 className="text-base font-semibold text-text-primary">{area}</h2>
                <p className="mt-2 text-body-sm text-text-secondary">
                  Architecture entrypoint is wired without mock records or disposable demo content.
                </p>
              </GlassPanel>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
