<p align="center"><img src=".images/icon.png" width="96" alt="graphite-ui"></p>

<h1 align="center">graphite-ui</h1>

<p align="center">The colours, type and React components behind Graphite Console and Graphite Tracker.</p>

<p align="center">
  <img src=".images/tour.webp" width="900" alt="A tour of the component preview: colours, notifications, form fields, a dialog and a message with undo">
</p>

Install `@project-graphite/ui` and load one stylesheet to use the same controls and colours in both apps.

The dark theme includes touch-friendly controls. See [the docs](docs/README.md) for components and tokens.

## What it does

- Colour, font, radius, shadow and motion tokens in one `theme.css`, usable as Tailwind classes such as `bg-surface`, `text-muted` and `border-line`.
- Around 30 React components built on Material UI: layout (`AppShell`, `PageHeader`, `Tabs`), dialogs and menus, form fields, chips, snackbars and skeletons.
- Touch-friendly sizing through the `--touch` variable.
- Pass your link component to `UiProvider` to use your own router.

## How it fits together

```mermaid
flowchart LR
  tokens["theme.css (tokens)"] --> components["React components"]
  mui["Material UI theme"] --> components
  components --> app["Graphite app"]
  link["App's link component"] -->|UiProvider| components
```

## Preview

`npm run preview:dev` shows every component in every state. This is the form section:

![Form fields in the component preview](.images/preview-fields.png)

## Install

Install the package from a public GitHub release URL. No token is required.

```sh
npm install --save-exact https://github.com/project-graphite/graphite-ui/releases/download/v2.0.0/project-graphite-ui-2.0.0.tgz
```

The app also needs the peer dependencies: `react`, `react-dom`, `@mui/material`, `@emotion/react`, `@emotion/styled` and `@emotion/cache`.

Load the theme after Tailwind. `@source` lets Tailwind see the classes the components use, and its path is relative to the CSS file:

```css
@import 'tailwindcss';
@import '@project-graphite/ui/theme.css';
@source '../node_modules/@project-graphite/ui/dist';
```

Wrap the app in `UiProvider` and pass it a link component:

```tsx
import { UiProvider, type UiLinkProps } from '@project-graphite/ui';

const Link = ({ href, ...props }: UiLinkProps) => <a href={href} {...props} />;

<UiProvider link={Link}>
  <App />
</UiProvider>;
```

With a router, render its link instead, for example `<RouterLink to={href} {...props} />`. Then import components from the package root:

```tsx
import { AppShell, Button, Dialog, TextField } from '@project-graphite/ui';
```

## Develop

```sh
npm ci
npm run lint
npm run build
npm run preview:dev
```

`build` type-checks, compiles `dist/` and builds the preview. The preview is not published.

To try a change in an app before releasing it, run `npm run build && npm pack`, then `npm install --no-save <path to the .tgz>` in the app.

## Release

Pushing a tag such as `v2.0.1` runs the `Release` workflow, which builds the package and publishes the tarball as a GitHub release. Merging to `main` only runs checks. The tag must match `version` in `package.json`.

## Project layout

| Folder | What is in it |
| --- | --- |
| `src/components` | The React components |
| `src/theme.css`, `src/theme.ts` | The tokens and the Material UI theme |
| `src/lib` | Small helpers such as `timeAgo` and `errorMessage` |
| `preview` | The component preview app |

Part of [Project Graphite](https://project-graphite.com).
