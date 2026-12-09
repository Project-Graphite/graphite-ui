# Getting started

## Install

Releases are attached to GitHub releases, and the repository is public, so no token is needed. Install a release by URL:

```sh
npm install --save-exact https://github.com/project-graphite/graphite-ui/releases/download/v2.0.0/project-graphite-ui-2.0.0.tgz
```

The app also needs the peer dependencies: `react`, `react-dom`, `@mui/material`, `@emotion/react`, `@emotion/styled` and `@emotion/cache`.

## Load the theme

Load the theme after Tailwind. `@source` lets Tailwind see the classes the components use, and its path is relative to the CSS file:

```css
@import 'tailwindcss';
@import '@project-graphite/ui/theme.css';
@source '../node_modules/@project-graphite/ui/dist';
```

## Wrap the app

The package never imports a router. Pass a link component to `UiProvider`:

```tsx
import { UiProvider, type UiLinkProps } from '@project-graphite/ui';

const Link = ({ href, ...props }: UiLinkProps) => <a href={href} {...props} />;

<UiProvider link={Link}>
  <App />
</UiProvider>;
```

With a router, render its link instead, for example `<RouterLink to={href} {...props} />`.

## Use a component

Import components from the package root:

```tsx
import { AppShell, Button, Dialog, TextField } from '@project-graphite/ui';
```

See [Components](components.md) for the full list and [Tokens and theme](tokens-and-theme.md) for the classes the tokens give you.
