import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

import iconPng from '@assets/logo/spynex-icon.png';
import wordmarkPng from '@assets/logo/spynex-wordmark.png';

const CINEMATIC = [0.22, 1, 0.36, 1] as const;
const PARTICLE_COUNT = 25;

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
  driftY: number;
  opacity: number;
}

function generateParticles(count: number): Particle[] {
  const particles: Particle[] = [];
  for (let i = 0; i < count; i++) {
    particles.push({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 6 + 6,
      delay: Math.random() * 4,
      driftX: (Math.random() - 0.5) * 40,
      driftY: (Math.random() - 0.5) * 40,
      opacity: Math.random() * 0.5 + 0.2,
    });
  }
  return particles;
}

function ParticleField() {
  const particles = useMemo(() => generateParticles(PARTICLE_COUNT), []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            backgroundColor: '#4fffb0',
          }}
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0, p.opacity, p.opacity * 0.4, p.opacity, 0],
            x: [0, p.driftX, -p.driftX * 0.5, p.driftX * 0.8, 0],
            y: [0, p.driftY, -p.driftY * 0.6, p.driftY * 0.4, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

function AmbientPulse() {
  return (
    <motion.div
      className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      style={{
        width: 600,
        height: 600,
        borderRadius: '50%',
        background:
          'radial-gradient(circle, rgba(79,255,176,0.08) 0%, transparent 70%)',
      }}
      animate={{
        opacity: [0.06, 0.12, 0.06],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  );
}

export function SplashScreen() {
  const navigate = useNavigate();

  return (
    <AnimatePresence>
      <div className="relative flex min-h-dvh w-full flex-col items-center overflow-hidden bg-[#000000]">
        {/* Particles — entrance first */}
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: CINEMATIC }}
        >
          <ParticleField />
          <AmbientPulse />
        </motion.div>

        {/* Center content */}
        <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-4 px-6">
          {/* Logo icon with float + glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3, ease: CINEMATIC }}
          >
            <motion.img
              src={iconPng}
              alt="SPYNEX"
              draggable={false}
              className="h-[120px] w-[120px] object-contain"
              style={{
                filter: 'drop-shadow(0 0 30px rgba(79,255,176,0.6))',
              }}
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </motion.div>

          {/* Wordmark */}
          <motion.img
            src={wordmarkPng}
            alt="SPYNEX"
            draggable={false}
            className="w-[200px] object-contain"
            style={{
              filter: 'drop-shadow(0 0 20px rgba(79,255,176,0.4))',
            }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.5, ease: CINEMATIC }}
          />

          {/* Tagline */}
          <motion.p
            className="mt-2 text-center font-display text-sm tracking-[0.15em]"
            style={{ color: 'rgba(255,255,255,0.4)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6, ease: CINEMATIC }}
          >
            End-to-End Encrypted. Zero Trace.
          </motion.p>
        </div>

        {/* Bottom section — buttons + footer */}
        <motion.div
          className="relative z-10 w-full px-6"
          style={{
            paddingBottom: 'calc(48px + env(safe-area-inset-bottom, 0px))',
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8, ease: CINEMATIC }}
        >
          {/* Footer text */}
          <p
            className="mb-4 text-center text-[11px]"
            style={{ color: 'rgba(255,255,255,0.25)' }}
          >
            By using SPYNEX, you agree to our Terms and Privacy Policy
          </p>

          {/* Buttons */}
          <div className="mx-auto flex w-full max-w-md flex-col gap-3">
            <motion.button
              type="button"
              className="glow-green h-14 w-full rounded-2xl bg-[#4fffb0] text-base font-bold text-black transition-shadow duration-300 hover:shadow-[0_0_30px_rgba(79,255,176,0.5),0_0_80px_rgba(79,255,176,0.15)]"
              whileTap={{ scale: 0.97 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => {
                void navigate('/onboarding/display-name');
              }}
            >
              Create Identity
            </motion.button>

            <motion.button
              type="button"
              className="h-14 w-full rounded-2xl border border-[rgba(79,255,176,0.3)] bg-transparent text-base font-medium text-white transition-colors duration-300 hover:border-[#4fffb0] hover:bg-[rgba(79,255,176,0.05)]"
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                void navigate('/auth/restore');
              }}
            >
              I Have an Account
            </motion.button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

export default SplashScreen;
