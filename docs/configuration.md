# Configuration

This page lists everything an app configures when it uses `@project-graphite/ui`: the CSS entry points, the `UiProvider` props and the browser state the package reads and writes.

## CSS

| Directive | Purpose |
| :--- | :--- |
| `@import '@project-graphite/ui/theme.css';` | Loads the tokens, base styles and component classes. Place it after `@import 'tailwindcss';`. |
| `@source '<path to>/@project-graphite/ui/dist';` | Lets Tailwind scan the compiled components for the utility classes they use. The path is relative to the CSS file that contains it. |

`theme.css` defines the tokens in a Tailwind `@theme` block, so each token is also a utility class. See [Tokens](tokens.md).

## `UiProvider`

`UiProvider` supplies the Material UI theme, the Emotion cache and the link component to every component in the package. Render it once, above all other package components.

| Prop | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `children` | `ReactNode` | Yes | The app. |
| `link` | `ComponentType<UiLinkProps>` | Yes | The component used for every navigation link: `AppShell`, `Tabs`, `Pagination`, `Menu` items and `TagChip` with `href`. |

### `UiLinkProps`

```ts
interface UiLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  href: string;
}
```

A link component receives `href` plus the standard anchor attributes. Components outside `UiProvider` fall back to a plain `<a>`.

### Behaviour

- The theme is created with `createGraphiteTheme(link)` and memoised on `link`. Pass a stable component reference, such as one defined at module level, so the theme is not rebuilt on every render. See [Theme](theme.md).
- The Emotion cache uses the key `mui`. On first render the provider prepends a `<style>` element containing `@layer theme, base, mui, components, utilities;` to `document.head` and wraps every Material UI rule in `@layer mui`. Tailwind utilities therefore override Material UI styles.
- If the document contains `<meta name="csp-nonce" content="...">`, its content is used as the nonce of the inserted `<style>` element and of the Emotion cache.
- The provider reads `document` when it first renders. It is a browser-only component.

## Content security policy

The package injects styles through Emotion. An app that enforces a style nonce publishes the nonce in `<meta name="csp-nonce">` so the injected styles are allowed.

## Browser storage

| Key | Storage | Written by | Values | Description |
| :--- | :--- | :--- | :--- | :--- |
| `graphite-sidebar-collapsed` | `localStorage` | `AppShell` (when `sidebar` is set) | `1`, `0` | Whether the sidebar is collapsed. Storage errors are ignored and the sidebar starts expanded. |

## Network requests

`OutageGate` is the only component that makes requests. It calls the `healthUrl` it is given. See [Feedback and states](components/feedback.md#outagegate).
