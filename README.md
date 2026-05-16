# SPYNEX

> Futuristic, encrypted, privacy-first communication.
> Military-grade. Cyberpunk minimal. AMOLED-first.

[![phase](https://img.shields.io/badge/phase-1.0%20scaffold-00E68A?style=flat-square&labelColor=0A0C10)](#roadmap)
[![stack](https://img.shields.io/badge/stack-vite%20%2B%20react%20%2B%20ts-00E68A?style=flat-square&labelColor=0A0C10)](#stack)

---

## Stack

- **Build / framework:** Vite, React 18, TypeScript (strict)
- **Styling:** TailwindCSS, custom AMOLED theme, glassmorphism utilities
- **Motion:** Framer Motion (cinematic easings, no bouncy curves)
- **State:** Zustand (persisted UI store, ephemeral session store)
- **Lists:** React Virtuoso (for chat virtualization in Phase 2)
- **Backend:** Supabase JS client (lazy-initialized)
- **Offline cache:** Dexie (IndexedDB) — ciphertext-only
- **Calls:** WebRTC + ZegoCloud (Phase 3+)
- **Lint / format:** ESLint flat config (typed), Prettier

## Folder layout

```
src/
  app/         # AppShell, providers, top-level <App />
  routes/      # React Router v6 route tree
  ui/          # Reusable primitives (Brand, NeonButton, GlassCard, …)
  features/    # Vertical slices (chat, calls, vault, identity) — Phase 2+
  stores/      # Zustand stores (uiStore, sessionStore)
  services/    # External adapters (Supabase, Dexie)
  hooks/       # Cross-cutting React hooks
  lib/         # Utilities (cn, env, logger)
  assets/      # PNG brand assets — logos, icons
  styles/      # globals.css + Tailwind layers
```

Path aliases (configured in `tsconfig.app.json` + `vite.config.ts`):

```
@app/*  @routes/*  @ui/*  @features/*  @stores/*
@services/*  @hooks/*  @lib/*  @assets/*  @styles/*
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

## Brand rules (non-negotiable)

- AMOLED-first dark surfaces (`bg-ink-0`, `bg-ink-100`).
- Neon **emerald** accent (`#00E68A`), edge lighting, glassmorphism.
- **PNG logo assets only** — `src/assets/logo/spynex-icon.png` and
  `src/assets/logo/spynex-wordmark.png`. Never SVG.
- Cinematic transitions (cubic-bezier `0.22, 1, 0.36, 1`). No bouncy curves.
- 60fps target — GPU transforms, `will-change`, no layout thrash.

Logo PNGs are generated via `scripts/generate_logos.py` so they remain
reproducible and committed alongside source.

## Roadmap

- [x] **Phase 1.0** — Frontend scaffold, brand system, theme tokens
- [ ] **Phase 1.1** — Auth flows (Supabase), device identity bootstrap
- [ ] **Phase 2.0** — Encrypted messaging, Dexie cache, Virtuoso chat list
- [ ] **Phase 3.0** — 1:1 calls (WebRTC), group calls (ZegoCloud)
- [ ] **Phase 4.0** — Vault, key rotation, multi-device sync

## License

Proprietary — © SPYNEX.
