# shell/ — OSS Shell Host

> Read [plate-mfe/CLAUDE.md](../CLAUDE.md) first.

## Role

The shell is the **Module Federation host**. It owns the top-level layout (sidebar, header, chat panel) and loads all other MFEs as remotes at runtime. It runs on **port 3000**.

## Dynamic router (Plans 01 + 02)

Routes are **not hardcoded** — they are registered at boot from manifests. The flow:

```
main.js
  ├── initRegistry(router)           // wires the router ref into the registry
  ├── registerMfe(manifest) × N      // adds routes + nav items for each OSS MFE
  └── app.mount('#app')              // all routes are in place before first render
```

### Key files

| File | Purpose |
|---|---|
| `src/router/index.js` | Shell-only routes: `/login`, `/auth/callback`, `dashboard`, `ai-chat`. Layout route named `'layout'`. |
| `src/router/registry.ts` | `initRegistry(router)`, `registerMfe(manifest)`, reactive `manifests` ref. Enterprise MFEs call `registerMfe()` from their manifest `setup()` to inject themselves. |
| `src/router/defaults.ts` | Default manifests for the 5 OSS MFEs (origin, workloads, flows, assure, agents). These are the source of truth for which routes and sidebar nav items the OSS shell provides. |

### Adding a new MFE (OSS or enterprise)

1. Add a `MfeManifest` object with `routes` and `navItems`
2. Call `registerMfe(manifest)` — routes are added to the `'layout'` parent via `router.addRoute('layout', route)`
3. If enterprise: call `registerMfe()` from the MFE's `manifest.ts` `setup()` function, which the shell invokes at boot after loading the remote

### Sidebar nav items

`MainLayout.vue` derives the `services` computed from `manifests.value` in the registry — it's reactive. Adding a manifest automatically updates the sidebar. Icon names in `NavItem.icon` are resolved against `iconMap` in `MainLayout.vue` (Heroicons 24/outline).

Currently mapped icons: `ServerIcon`, `CubeIcon`, `RocketLaunchIcon`, `BeakerIcon`, `CpuChipIcon`, `SparklesIcon`. Add to `iconMap` when new icons are needed.

## Extension slots

The shell renders two `<ExtensionSlot>` components from `@plate/shell-sdk`:
- `shell.topnav.right` — top-right header area (enterprise: tenant switcher, license badge)
- `shell.global-banner` — above `<router-view>` (enterprise: license expiry warning)

Enterprise `shell-overlay` MFE fills these via `registerExtension()`.

## Runtime config

All URLs and feature flags come from `public/config.js` → `window.__PLATE_CONFIG__`. Never read from `import.meta.env`. Key fields:
- `MFE_REMOTES` — map of MFE name → `{ url, required }` — consumed by `@module-federation/runtime` at boot
- `FEATURE_ENDPOINTS` — list of API base URLs to call `GET /api/v1/features` on at boot
- `AUTH_*` — OIDC config

## Module Federation

Runtime federation via `@module-federation/runtime` (not build-time). Init happens in `main.js` using `MFE_REMOTES` from config — no Vite config changes needed to add/remove remotes. Shared singletons: `vue`, `vue-router`, `pinia`.

## shell-sdk

`@plate/shell-sdk` is a local package at `../shell-sdk/` (not a submodule, just a directory in `plate-mfe`). In dev, Vite resolves it from TypeScript source via path alias. Exports: `ExtensionSlot`, `registerExtension`, `registerMfe`, `useFeatures`, `loadFeatures`, `getConfig`, `usePlateConfig`.
