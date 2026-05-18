import { NavLink } from 'react-router-dom';

import { primaryNavigation } from '@shared';
import { cn } from '@lib/cn';

export function SidebarNav() {
  return (
    <aside className="hidden desktop:flex desktop:w-72 desktop:shrink-0 desktop:flex-col desktop:border-r desktop:border-border/10 desktop:bg-background/55 desktop:p-4 desktop:backdrop-blur-xl">
      <nav className="flex flex-col gap-2" aria-label="Primary">
        {primaryNavigation.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            className={({ isActive }) =>
              cn(
                'rounded-2xl px-4 py-3 text-body-sm font-medium text-text-secondary transition duration-250 ease-cinematic hover:bg-border/[0.05] hover:text-text-primary',
                isActive && 'bg-accent/10 text-accent shadow-glow-sm',
              )
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
