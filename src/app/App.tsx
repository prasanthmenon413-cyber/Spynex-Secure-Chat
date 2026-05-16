import { Outlet, ScrollRestoration } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

import { AppShell } from '@app/AppShell';
import { useThemeBoot } from '@hooks/useThemeBoot';

export function App() {
  useThemeBoot();

  return (
    <AppShell>
      <ScrollRestoration />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key="route"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full gpu"
        >
          <Outlet />
        </motion.div>
      </AnimatePresence>
    </AppShell>
  );
}

export default App;
