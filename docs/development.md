# Development

This page describes the repository layout, the npm commands, the component preview, the CI checks and the release process of `graphite-ui`.

## Repository layout

| Path | Purpose |
| :--- | :--- |
| `src/index.ts` | The package entry point and the list of public exports. |
| `src/components` | The React components. |
| `src/UiProvider.tsx` | `UiProvider`, `UiLinkProps` and the link context. |
| `src/theme.css` | The design tokens, base styles and component classes. Published as `@project-graphite/ui/theme.css`. |
| `src/theme.ts` | `createGraphiteTheme`, the Material UI theme. |
| `src/lib` | Helpers: `errors.ts`, `timeAgo.ts`, `useDelayed.ts` and `overlay.ts`. |
| `preview` | The component preview app (Vite). Not published. |
| `docs` | This documentation. |
| `.github/workflows` | The `Main`, `PR` and `Release` workflows. |
| `tsconfig.json`, `tsconfig.build.json` | Type-check configuration and the configuration that emits `dist/`. |

A component is public only when `src/index.ts` exports it.

## Commands

Run from the repository root.

| Command | Description |
| :--- | :--- |
| `npm ci` | Installs the locked dependencies. |
| `npm run lint` | Runs `oxlint` on `src` and `preview`. |
| `npm run build` | Type-checks (`tsc -p tsconfig.json`), emits `dist/` (`tsc -p tsconfig.build.json`) and builds the preview into `preview-dist` (`vite build`). |
| `npm run preview:dev` | Starts the component preview with Vite. |

The package defines no test script.

## Component preview

`npm run preview:dev` starts a Vite app from `preview/` that renders every component in every state, with Tailwind and the Graphite theme loaded. The preview is built by `npm run build` and is not published.

## Try a change in an app

1. Build and pack the package.

   ```bash
   npm run build && npm pack
   ```

2. In the app, install the tarball without saving it to `package.json`.

   ```bash
   npm install --no-save <path to the .tgz>
   ```

## CI

| Workflow | Trigger | Jobs |
| :--- | :--- | :--- |
| `PR` | Pull requests | `Package` (shared package checks), `Secrets` (secret scanning), `Conventions` (pull request conventions) |
| `Main` | Push to `main` | `Package`, `Secrets` |
| `Release` | Push of a tag matching `v*` | The shared release workflow with `package: true` |

The jobs are reusable workflows from the `project-graphite/actions` repository.

## Release

1. Set `version` in `package.json` to the release version.
2. Push a tag `v<version>`, for example `v2.0.0`. The tag must match `version`.
3. The `Release` workflow builds the package and publishes the tarball as a GitHub release.

Merging to `main` runs checks only and does not release.
