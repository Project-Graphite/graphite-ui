# Feedback and states

This page documents the components that show empty, error, outage, loading and notification states: `EmptyState`, `ErrorState`, `OutageGate`, `SnackbarProvider` with `useSnackbar`, and the skeleton components.

## EmptyState

A placeholder for a view or section with nothing to show.

| Prop | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `title` | `string` | Yes | | Heading text. |
| `variant` | `'filtered' \| 'page' \| 'section' \| 'widget'` | No | `'section'` | Layout. |
| `level` | `2 \| 3 \| 4 \| 5 \| 6` | No | `2` | Heading level of the title. |
| `icon` | `IconName` | No | | Icon shown above the title. See [Icon](content.md#icon). |
| `children` | `ReactNode` | No | | Body text below the title. |
| `action` | `ReactNode` | No | | Actions below the body. |

| Variant | Appearance |
| :--- | :--- |
| `page` | Centred, generous padding, `text-title` heading. |
| `section` | Centred inside a dashed border, `text-h2` heading. |
| `filtered` | Centred with compact padding, `text-h2` heading. |
| `widget` | A single line: icon, title as a paragraph (no heading, `level` and `children` are not used) and the action at the end. |

## ErrorState

A bordered error panel with `role="alert"`.

| Prop | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `title` | `string` | Yes | | Heading, rendered as `<h2>`. |
| `children` | `ReactNode` | No | | Explanation below the title. |
| `onRetry` | `() => void` | No | | Shows a `Try again` button that calls the function. |
| `action` | `ReactNode` | No | | Extra actions, shown after the retry button. |

## OutageGate

Replaces its children with an outage page while the server is unreachable or failing, and reloads the page once the server recovers.

| Prop | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `healthUrl` | `string` | Yes | URL requested to check the server. |
| `productName` | `string` | Yes | Product name used in the outage titles. |
| `offlineHint` | `string` | Yes | Body text shown for the offline cause. |
| `subscribe` | `(listener: () => void) => () => void` | Yes | Registers a listener and returns a function that unregisters it. The gate runs a health check each time the app calls the listener, for example after a failed API request. |
| `children` | `ReactNode` | Yes | The app, rendered while the server is healthy. |

Health check:

| Condition | Result |
| :--- | :--- |
| `navigator.onLine` is `false` | `offline` |
| `GET healthUrl` (`cache: 'no-store'`, 5 second timeout) returns a successful status | `ok` |
| The response status is 502, 503 or 504 | `updating` |
| Any other unsuccessful status | `failing` |
| The request throws, including the timeout | `updating` |

Outage page by cause:

| Cause | Eyebrow | Title | Body |
| :--- | :--- | :--- | :--- |
| `offline` | `offline` | `You are offline` | `offlineHint` |
| `updating` | `temporarily unavailable` | `<productName> is being updated` | `This usually takes under a minute, and the page reloads by itself once it is back.` |
| `failing` | `server error` | `<productName> is having trouble` | `The server is up but answering with errors. It has been noticed; the page reloads by itself once it recovers.` |

Behaviour:

- The gate shows the outage page only when a listener-triggered check returns a cause other than `ok`.
- The page rechecks automatically. The delay before attempt `n` (from 0) is `min(15 s, 3 s × 2^n)`: 3, 6, 12 and then 15 seconds.
- The `Try again now` button checks immediately.
- When a check returns `ok`, the page calls `window.location.reload()`.

## SnackbarProvider and useSnackbar

Transient notifications. `SnackbarProvider` takes `children` and renders the notifications in a region fixed to the bottom right of the viewport (above the tab bar on small screens). `useSnackbar()` returns the function that shows one.

```tsx
const showSnackbar = useSnackbar();
showSnackbar({ message: 'Saved', action: { label: 'Undo', onSelect: undo } });
```

Argument of the returned function:

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `message` | `string` | Yes | Main text. |
| `detail` | `string` | No | Secondary monospace line, truncated to one line. |
| `action` | `{ label: string } & ({ href: string } \| { onSelect: () => void })` | No | A button. `href` navigates with a plain link; `onSelect` runs a callback. Either one dismisses the snackbar. |
| `tone` | `'error'` | No | Marks an error. |

Behaviour:

- At most three snackbars are kept. A new one removes the oldest when three are already shown.
- Non-error snackbars dismiss themselves after 6 seconds. The timer pauses on hover and focus.
- Error snackbars (`tone: 'error'`) have `role="alert"`, a danger accent and stay until dismissed.
- Every snackbar has a `Dismiss` button.
- Outside a `SnackbarProvider`, the function does nothing.

## Skeletons

Loading placeholders. Everything except `Skeleton`, `TabsSkeleton` and `actionSkeletonClass` is wrapped in `Placeholder`.

| Export | Props | Description |
| :--- | :--- | :--- |
| `Skeleton` | `className?: string` (default `''`) | One rounded wave block, sized by `className`. Hidden from assistive technology. The wave is disabled when the user prefers reduced motion. |
| `Placeholder` | `label: string`, `children: ReactNode`, `className?: string` (default `''`) | Container with `role="status"` and `aria-busy="true"`. Invisible for the first 200 ms, then fades in, so fast loads show nothing. |
| `ListSkeleton` | `label?: string` (default `'Loading'`), `rows?: number` (default `5`) | Rows with a title line and a subtitle line. |
| `LinesSkeleton` | `label?: string` (default `'Loading'`), `lines?: number` (default `3`), `className?: string` (default `''`) | Lines of text; the last is shorter. |
| `FormSkeleton` | `label?: string` (default `'Loading settings'`), `fields?: number` (default `3`) | A heading, labelled fields and a button. |
| `FormPanelSkeleton` | `label: string`, `fields?: number` (default `2`) | A `form-panel` card with an eyebrow, a title, fields and a button. |
| `PageSkeleton` | `label?: string` (default `'Loading page'`), `children?: ReactNode` | An eyebrow and title, then `children`, or three text lines when there are none. |
| `TabsSkeleton` | `count?: number` (default `4`) | A row of tab-sized blocks. Not wrapped in `Placeholder`. |
| `actionSkeletonClass` | | The string `'h-[2.375rem] rounded-lg'`, a class list for a button-sized `Skeleton`. |
