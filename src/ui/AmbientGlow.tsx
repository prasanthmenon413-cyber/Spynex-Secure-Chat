import { motion } from 'framer-motion';

/**
 * Cinematic ambient lighting for the AMOLED canvas.
 * - GPU-only transforms (no layout thrash).
 * - Pointer-events disabled so it never intercepts input.
 * - Reduced-motion safe via CSS.
 */
export function AmbientGlow() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <motion.div
        className="absolute -top-32 left-1/2 h-[42rem] w-[42rem] -translate-x-1/2 rounded-full bg-spynex/[0.10] blur-[120px] gpu"
        animate={{ opacity: [0.55, 0.85, 0.55] }}
        transition={{ duration: 9, ease: 'easeInOut', repeat: Infinity }}
      />
      <motion.div
        className="absolute -bottom-40 -right-32 h-[34rem] w-[34rem] rounded-full bg-spynex/[0.06] blur-[120px] gpu"
        animate={{ opacity: [0.35, 0.65, 0.35] }}
        transition={{ duration: 11, ease: 'easeInOut', repeat: Infinity, delay: 1.4 }}
      />
      <div
        className="absolute inset-0 opacity-[0.05] mix-blend-screen"
        style={{
          backgroundImage:
            'radial-gradient(rgba(0,230,138,0.55) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
      <div className="absolute inset-x-0 top-0 h-px bg-edge-line" />
    </div>
  );
}
