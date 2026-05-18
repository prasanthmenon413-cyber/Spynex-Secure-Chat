import { motion } from 'framer-motion';

export function AmbientBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <motion.div
        className="absolute -top-32 left-1/2 h-[42rem] w-[42rem] -translate-x-1/2 rounded-full bg-glow-cyan/[0.12] blur-[125px] gpu"
        animate={{ opacity: [0.48, 0.82, 0.48] }}
        transition={{ duration: 9, ease: 'easeInOut', repeat: Infinity }}
      />
      <motion.div
        className="absolute -bottom-40 -right-32 h-[34rem] w-[34rem] rounded-full bg-glow-deep/[0.16] blur-[120px] gpu"
        animate={{ opacity: [0.36, 0.68, 0.36] }}
        transition={{ duration: 11, ease: 'easeInOut', repeat: Infinity, delay: 1.4 }}
      />
      <div
        className="absolute inset-0 opacity-[0.045] mix-blend-screen"
        style={{
          backgroundImage: 'radial-gradient(rgba(0,229,255,0.58) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
      <div className="absolute inset-x-0 top-0 h-px bg-edge-line" />
    </div>
  );
}
