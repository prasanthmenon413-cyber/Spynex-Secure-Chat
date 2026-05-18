# QYVEX

> Privacy-focused realtime secure messaging PWA.
> Session-inspired. Matte black. Cyan neon. Mobile-first.

[![phase](https://img.shields.io/badge/phase-foundation-00E5FF?style=flat-square&labelColor=000000)](#roadmap)
[![stack](https://img.shields.io/badge/stack-vite%20%2B%20react%20%2B%20ts-00E5FF?style=flat-square&labelColor=000000)](#stack)

---

## Stack

- **Build / framework:** Vite, React 18, TypeScript (strict)
- **Styling:** TailwindCSS, QYVEX token system, glassmorphism utilities
- **Motion:** Framer Motion (cinematic easings, no bouncy curves)
- **State:** Zustand root store architecture
- **Offline cache:** Dexie (IndexedDB) — ciphertext-only
- **PWA:** vite-plugin-pwa, Workbox, installable manifest
- **Lint / format:** ESLint flat config (typed), Prettier

## Folder layout

```
src/
  animations/  # Framer Motion presets
  app/         # AppShell, providers, initialization, error boundaries
  assets/      # PNG brand assets
  components/  # Reusable UI primitives
  features/    # Vertical product slices
  hooks/       # Cross-cutting React hooks
  layouts/     # Responsive shell and navigation layouts
  lib/         # Utilities, env, PWA, Dexie
  pages/       # Route-level screens
  routes/      # React Router v6 route tree
  shared/      # Cross-feature constants
  stores/      # Zustand stores
  styles/      # globals.css + Tailwind layers
  types/       # Shared TypeScript contracts
```

Path aliases (configured in `tsconfig.app.json` + `vite.config.ts`):

```
@app/*  @animations/*  @components/*  @layouts/*  @pages/*
@routes/*  @shared/*  @features/*  @stores/*  @hooks/*
@lib/*  @assets/*  @styles/*  @types/*
```

## Getting started

```bash
pnpm install
cp .env.example .env.local
pnpm dev          # http://localhost:5173
```

### Scripts

| Command           | Description                                  |
| ----------------- | -------------------------------------------- |
| `pnpm dev`        | Start Vite dev server                        |
| `pnpm build`      | Typecheck + production build                 |
| `pnpm preview`    | Preview the production build                 |
| `pnpm lint`       | ESLint (typed, flat config)                  |
| `pnpm typecheck`  | `tsc -b --noEmit` across all project refs    |
| `pnpm format`     | Prettier write `src/**`                      |

## Foundation rules

- Matte black dark-only UI.
- Neon cyan accent (`#00E5FF`), edge lighting, glassmorphism.
- **PNG logo assets only** — `src/assets/logo/qyvex-icon.png` and
  `src/assets/logo/qyvex-wordmark.png`. Never SVG.
- Cinematic transitions (cubic-bezier `0.22, 1, 0.36, 1`). No bouncy curves.
- 60fps target — GPU transforms, `will-change`, no layout thrash.

Logo PNGs are generated via `scripts/generate_logos.py`.

## Roadmap

- [x] **Foundation** — PWA, routing, storage, stores, responsive shell
- [ ] **Identity** — device keys, handles, recovery
- [ ] **Messaging** — encrypted realtime communication
- [ ] **QVEX mode** — hidden private-mode flows

## License

Proprietary — © QYVEX.
