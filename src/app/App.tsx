import { useEffect } from 'react';
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

import { AppShell } from '@app/AppShell';
import { initializeApp } from '@app/initializeApp';
import { pageTransition, pageVariants } from '@animations';
import { useThemeBoot } from '@hooks/useThemeBoot';
import { useViewport } from '@hooks/useViewport';

export function App() {
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  useThemeBoot();
  useViewport();

  useEffect(() => {
    void initializeApp();
  }, []);

  return (
    <AppShell>
      <ScrollRestoration />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={location.pathname}
          variants={prefersReducedMotion ? {} : pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={pageTransition}
          className="h-full min-h-0 w-full gpu"
        >
          <Outlet />
        </motion.div>
      </AnimatePresence>
    </AppShell>
  );
}

export default App;
