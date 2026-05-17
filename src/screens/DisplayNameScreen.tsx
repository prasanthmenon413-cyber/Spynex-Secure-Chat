import { motion } from 'framer-motion';

export function DisplayNameScreen() {
  return (
    <div className="flex min-h-dvh w-full items-center justify-center bg-[#000000]">
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <h1 className="font-display text-2xl font-semibold text-white">
          Create Your Identity
        </h1>
        <p className="mt-2 text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>
          Display name setup — coming soon.
        </p>
      </motion.div>
    </div>
  );
}

export default DisplayNameScreen;
