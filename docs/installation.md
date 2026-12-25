# Installation

This page describes how to install `@project-graphite/ui` into a Graphite web app from a GitHub release.

## Requirements

| Component | Version |
| :--- | :--- |
| `react` | `^19.3.0` |
| `react-dom` | `^19.3.0` |
| `@mui/material` | `^9.5.0` |
| `@emotion/react` | `^11.14.0` |
| `@emotion/styled` | `^11.14.1` |
| `@emotion/cache` | `^11.14.0` |
| Tailwind CSS | 4 (`theme.css` uses the `@theme` and `@utility` directives) |

The first six are declared as `peerDependencies` of the package and must be installed by the app.

## Install

1. Install the release tarball by URL. The repository is public, so no token is needed.

   ```bash
   npm install --save-exact https://github.com/Project-Graphite/graphite-ui/releases/download/v2.0.0/project-graphite-ui-2.0.0.tgz
   ```

2. Install the peer dependencies if the app does not have them.

   ```bash
   npm install react react-dom @mui/material @emotion/react @emotion/styled @emotion/cache
   ```

3. Load the theme in the app's main CSS file, after Tailwind. The `@source` path is relative to the CSS file.

   ```css
   @import 'tailwindcss';
   @import '@project-graphite/ui/theme.css';
   @source '../node_modules/@project-graphite/ui/dist';
   ```

4. Wrap the app in `UiProvider` and pass it a link component.

   ```tsx
   import { UiProvider, type UiLinkProps } from '@project-graphite/ui';

   const Link = ({ href, ...props }: UiLinkProps) => <a href={href} {...props} />;

   <UiProvider link={Link}>
     <App />
   </UiProvider>;
   ```

   With a router, render the router's link instead, for example `<RouterLink to={href} {...props} />`.

5. Import components from the package root.

   ```tsx
   import { AppShell, Button, Dialog, TextField } from '@project-graphite/ui';
   ```

## Verify the install

- `npm ls @project-graphite/ui` lists the installed version.
- Rendering `<Button variant="primary">Save</Button>` inside `UiProvider` shows a light button on a near-black page. An unstyled button means `theme.css` is not loaded or the `@source` path does not reach `dist`.

## Update

Install the tarball of the new release with the same command and the new version in the URL.

## Uninstall

```bash
npm uninstall @project-graphite/ui
```

Remove the `theme.css` import, the `@source` line and the `UiProvider` wrapper from the app.

## Package contents

| Export path | Resolves to |
| :--- | :--- |
| `@project-graphite/ui` | `dist/index.js`, with types in `dist/index.d.ts` |
| `@project-graphite/ui/theme.css` | `src/theme.css` |

The package declares `"sideEffects": ["*.css"]` and publishes only `dist` and `src/theme.css`.
