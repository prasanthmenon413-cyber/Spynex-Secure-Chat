import { NavLink } from 'react-router-dom';

import { primaryNavigation } from '@shared';
import { cn } from '@lib/cn';

export function BottomNavigation() {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border/10 bg-background/82 px-3 pb-[max(var(--safe-bottom),0.75rem)] pt-2 backdrop-blur-2xl desktop:hidden"
      aria-label="Mobile primary"
    >
      <div className="mx-auto grid max-w-md grid-cols-4 gap-1">
        {primaryNavigation
          .filter((item) => item.isPrimary)
          .map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  'flex touch-target flex-col items-center justify-center rounded-2xl px-2 py-2 text-[0.68rem] font-medium text-text-muted transition duration-250 ease-cinematic',
                  isActive && 'bg-accent/10 text-accent shadow-glow-sm',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
      </div>
    </nav>
  );
}
