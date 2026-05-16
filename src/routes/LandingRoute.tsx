import { motion } from 'framer-motion';

import { Brand } from '@ui/Brand';
import { GlassCard } from '@ui/GlassCard';
import { NeonButton } from '@ui/NeonButton';
import { StatusPill } from '@ui/StatusPill';

const FEATURES = [
  {
    title: 'End-to-end encryption',
    body: 'Forward-secret messaging with per-device session keys.',
  },
  {
    title: 'Zero metadata leakage',
    body: 'Stateless relays, deterministic routing, no plaintext trails.',
  },
  {
    title: 'Local-first vault',
    body: 'Encrypted Dexie vault syncs only ciphertext to the cloud.',
  },
  {
    title: 'Secure calls',
    body: 'WebRTC + ZegoCloud DTLS-SRTP for low-latency 1:1 and group calls.',
  },
] as const;

export function LandingRoute() {
  return (
    <section className="relative grid h-full w-full place-items-center py-16 md:py-24">
      <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-7"
          >
            <StatusPill>Phase 1.0 — Secure boot online</StatusPill>
            <Brand size="xl" className="hidden md:flex" />
            <Brand size="lg" className="md:hidden" />
            <h1 className="font-display text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl">
              Encrypted by design.
              <br />
              <span className="text-spynex neon-text">Invisible by default.</span>
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
              SPYNEX is a privacy-first communication platform engineered for
              operators, journalists, and teams who treat metadata as a threat
              surface.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <NeonButton size="lg">Launch console</NeonButton>
              <NeonButton size="lg" variant="ghost">
                View protocol
              </NeonButton>
            </div>
          </motion.div>
        </div>

        <div className="lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {FEATURES.map((feature) => (
              <GlassCard key={feature.title} className="p-5">
                <div className="mb-2 h-1 w-10 rounded-full bg-spynex shadow-glow-sm" />
                <h3 className="text-sm font-medium text-white">
                  {feature.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-white/60">
                  {feature.body}
                </p>
              </GlassCard>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
