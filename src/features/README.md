# `features/`

Vertical slices of product domain logic. Each feature is self-contained:

```
features/
  messaging/   # encrypted messaging domain boundaries
  identity/    # device keys, handles, recovery flows
  network/     # relay reachability and transport orchestration
  qvex/        # hidden QVEX mode domain boundaries
```

Guidelines:

- A feature MAY import from `components/`, `lib/`, `hooks/`, `stores/`, `types/`.
- A feature MUST NOT import from another feature directly. Cross-feature
  communication happens through `stores/` or event bus utilities in `lib/`.
- A feature owns its routes (re-exported from `routes/`) and its store slice.
