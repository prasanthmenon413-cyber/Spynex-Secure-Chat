# `features/`

Vertical slices of product domain logic. Each feature is self-contained:

```
features/
  chat/        # messaging UI, hooks, services adapter
  calls/       # WebRTC + ZegoCloud orchestration (Phase 3+)
  identity/    # device keys, handles, recovery (Phase 2)
  vault/       # local-first encrypted storage (Phase 2)
```

Guidelines:

- A feature MAY import from `ui/`, `lib/`, `hooks/`, `services/`, `stores/`.
- A feature MUST NOT import from another feature directly. Cross-feature
  communication happens through `stores/` or event bus utilities in `lib/`.
- A feature owns its routes (re-exported from `routes/`) and its store slice.
