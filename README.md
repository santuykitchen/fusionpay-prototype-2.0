# FusionPay Wallet Monorepo

Universal Expo + React Native + React Native Web monorepo for the FusionPay wallet product.

This repository is only for wallet app and webapp experiences. The SEO landing website lives outside this repository.

## Architecture Summary

FusionPay supports three wallet distribution modes:

- **FusionPay B2C**: the main consumer wallet app.
- **Co-brand inside FusionPay**: the same FusionPay app experience with selectable brand identity, theme, copy, support/legal metadata, and light feature visibility changes.
- **White-label standalone apps**: separate client apps that reuse the shared wallet runtime, but may hide modules, add modules, reorder menus, or mount small client-specific extensions.

```text
apps/
  fusionpay/      # Thin Expo Router entrypoint for the main selectable app
  client-a/       # Thin Expo Router entrypoint for the fixed white-label app

packages/
  app-shell/      # Shared bootstrap, provider composition, boot flow, routing frame
  runtime/        # Runtime contracts for actions, extension slots, module registry
  brand/          # Shared brand identity engine for every app
  theme/          # Theme tokens derived from the active brand
  feature-config/ # Feature flags, module visibility, menu order
  ui/             # Lightweight shared UI primitives
  auth/           # Mocked brand-scoped auth foundation
  wallet/         # Prototype wallet screens and mocked wallet data
  user/           # Prototype profile/settings screen
  transaction/    # Prototype transaction history screen
  storage/        # Mock async storage with runtime and brand-scoped keys
  api-client/     # API client placeholder, no backend implementation
  types/          # Shared platform types

  modules/
    registry/     # Default module contribution registry
    swap/         # Mountable module placeholder
    staking/      # Mountable module placeholder
    rewards/      # Mountable module placeholder

  extensions/
    client-a/     # Isolated Client A feature/runtime contributions
```

Apps stay thin. They choose an app runtime config, mount shared route screens, and provide distribution-specific module/extension wiring only. Reusable product capability belongs in packages.

## Setup

```bash
pnpm install
```

Run the main FusionPay app:

```bash
pnpm web:fusionpay
pnpm ios:fusionpay
pnpm android:fusionpay
```

Run the Client A white-label app:

```bash
pnpm web:client-a
pnpm ios:client-a
pnpm android:client-a
```

Other workspace commands:

```bash
pnpm dev
pnpm dev:fusionpay
pnpm dev:client-a
pnpm typecheck
```

## Runtime Modes

`apps/fusionpay/src/app-profile.ts` exports `appRuntimeConfig` with:

- `runtimeMode: "selectable"`
- `initialBrandId: "fusionpay"`
- `availableBrandIds: ["fusionpay", "fusionpay-plus"]`

That enables the brand selector before login. Switching brand after login logs out, clears the previous brand-scoped runtime data, applies the selected brand, and returns to login.

`apps/client-a/src/app-profile.ts` exports `appRuntimeConfig` with:

- `runtimeMode: "fixed"`
- `fixedBrandId: "client-a"`
- `initialBrandId: "client-a"`

That disables selector UI. Client A still consumes the same `BrandProvider`, theme, feature config, storage naming, auth session scope, runtime contracts, module registry, and extension slots as every other app.

## Runtime Contracts

`packages/runtime` owns neutral runtime contracts that should not live in `packages/app-shell`:

- runtime actions such as logout and safe brand switching
- runtime extension slots for home/profile contributions
- module contribution registry context

Domain packages such as `wallet` and `user` consume `@fusionpay/runtime`, not `@fusionpay/app-shell`. This keeps dependency direction clean: app-shell composes runtime providers, while domain packages read neutral runtime contracts.

## Shared Brand Package

`packages/brand` is the shared identity engine, not just a selector. It owns:

- brand registry for FusionPay, a co-brand example, and Client A
- `BrandMode`: `fusionpay`, `cobrand`, `whitelabel`
- `BrandRuntimeMode`: `selectable`, `fixed`
- tenant id, display name, assets, support/legal metadata, and theme references
- `BrandProvider` and `useBrand()`
- selected-brand persistence through the shared storage abstraction

Co-brand selection exists only in `apps/fusionpay`, but both apps consume the same brand package.

## Feature Config

`packages/feature-config` is the source of feature availability. Brand logic does not decide which modules are enabled.

The resolver combines:

- default feature flags and default modules
- co-brand feature overrides
- optional white-label extension overrides
- optional extension menu contributions
- navigation/menu order

Examples in the prototype:

- FusionPay enables the swap/staking/rewards placeholders by default.
- FusionPay Plus disables staking through brand-level feature config.
- Client A disables staking, keeps rewards enabled, and uses extension-provided support/menu/module entries.

## Module Mounting

`packages/modules/*` expose small mountable entries/components. `packages/modules/registry` exposes the default module contribution list. Apps pass module contributions into `FusionPayApp`, and `packages/runtime` provides them to domain screens.

The wallet home screen reads `enabledModules` from `useFeatureConfig()` and mounts matching module contributions from `useModuleRegistry()`. This keeps module visibility config-driven and prevents `packages/wallet`, `packages/brand`, or app entrypoints from hardcoding all module behavior.

## Client Extensions

`packages/extensions/client-a` demonstrates the white-label extension pattern:

- feature config extension with Client A menu contribution and module overrides
- runtime extension with a small home card and profile section
- module contribution with a Client A support card

The Client A app wires this extension from `apps/client-a/app/_layout.tsx`. Shared packages do not contain Client A-specific branching.

## Import Aliases

Use package aliases instead of deep relative imports:

```ts
import { FusionPayApp } from "@fusionpay/app-shell";
import { useBrand } from "@fusionpay/brand";
import { useFeatureConfig } from "@fusionpay/feature-config";
import { useModuleRegistry } from "@fusionpay/runtime";
import { useTheme } from "@fusionpay/theme";
```

Each package exports public API from its own `src/index.ts` or `src/index.tsx`, but implementation is split into focused folders such as `screens`, `components`, `models`, `providers`, `hooks`, `registries`, and `resolvers`.

## Prototype Routes

Both apps use Expo Router with thin route files that mount shared package screens.

- `/` boots the app and redirects based on runtime state.
- `/select-brand` exists only in `apps/fusionpay`.
- `/login` uses the mocked auth screen from `packages/auth`.
- `/home`, `/asset/[assetId]`, `/send`, and `/receive` use wallet screens from `packages/wallet`.
- `/transactions` uses `packages/transaction`.
- `/profile` uses `packages/user`.

## Boundaries

- No backend code, database code, CI/CD, tests, or Storybook are included.
- `packages/app-shell` handles provider composition, boot flow, and app-wide routing gates only.
- `packages/runtime` owns cross-domain runtime contracts so domain packages do not import app-shell.
- Domain and screen behavior belongs in domain packages such as `wallet`, `auth`, `user`, `transaction`, and `modules/*`.
- Client-specific behavior belongs in `packages/extensions/*`.
- Storage keys are either runtime-scoped or brand-scoped, using tenant id and brand id for session/cache isolation.
