# AGENTS.md

## Cursor Cloud specific instructions

Velô Sprint is a client-only Vite + React + TypeScript SPA (EV configurator/checkout). There is no local backend to run: the app talks to a **hosted** Supabase project whose credentials are committed in `.env` (`VITE_SUPABASE_*`). The `supabase/` folder (migrations + `credit-analysis` edge function) is already deployed to that hosted project; you do NOT need to run `supabase` locally or `supabase db push` for normal development.

### Package manager
Use **yarn** (`yarn.lock` is the source of truth). A stray `package-lock.json` also exists; ignore the yarn warning about mixed lockfiles. Dependencies are refreshed by the startup update script (`yarn install`).

### Running / building
Standard scripts (see `package.json`): `yarn dev` (Vite dev server, http://localhost:5173), `yarn build` / `yarn build:dev`, `yarn preview`. Dev server binds only to localhost by default; use `yarn dev --host` if you need the network URL.

### Lint
`yarn lint` currently reports 7 pre-existing eslint errors in the existing source (e.g. `src/pages/Order.tsx`, `src/store/configuratorStore.ts`, `tailwind.config.ts`). These are not environment problems — do not "fix" them as part of setup.

### E2E tests (Playwright)
`yarn playwright test` (chromium project). Requires the dev server running on :5173 (there is no `webServer` configured in `playwright.config.ts`). Browsers install via `yarn playwright install chromium`.
- `playwright/e2e/online.spec.ts` passes (checks the app title).
- `playwright/e2e/pedidos.spec.ts` looks up a hard-coded order number `VLO-NCS9WW` that must already exist in the hosted DB; it can fail purely due to missing/rotated data, not because of a broken environment.

### Core flow
Landing (`/`) → Configurator (`/configure`) → Checkout (`/order`) → Success (`/success`); order lookup at `/lookup`. Placing an "À Vista" order writes a row to the hosted Supabase `orders` table and returns a `VLO-XXXXXX` order number. "Financiamento" additionally invokes the `credit-analysis` edge function.
