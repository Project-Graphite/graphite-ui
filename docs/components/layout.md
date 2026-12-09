# Layout and navigation

This page documents the layout and navigation components: `AppShell`, `PageHeader`, `Tabs` and `Pagination`.

## AppShell

The page frame: header with brand, primary navigation and actions, an optional collapsible sidebar, the main content area and a bottom tab bar on small screens.

| Prop | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `brand` | `{ href: string; mark: ReactNode; name: string }` | Yes | | Link at the left of the header. `mark` renders before `name`. |
| `nav` | `ShellNavItem[]` | Yes | | Primary navigation links in the header. Not rendered when empty. |
| `tabs` | `ShellTab[]` | Yes | | Bottom tab bar items. |
| `children` | `ReactNode` | Yes | | Page content, rendered in `<main id="content">`. |
| `actions` | `ReactNode` | No | | Content at the right of the header. |
| `alert` | `ReactNode` | No | | Content rendered inside the header, below the bar. |
| `sidebar` | `ReactNode` | No | | Sidebar content. Enables the sidebar layout and the collapse button. |
| `footer` | `ReactNode` | No | | Content rendered after `<main>`. |

```ts
interface ShellNavItem {
  active: boolean;
  href: string;
  label: string;
}

interface ShellTab extends ShellNavItem {
  icon: IconName;
  loading?: boolean;
}
```

`IconName` is one of the names listed under [Icon](content.md#icon).

Behaviour:

- A "Skip to content" link targets `#content`.
- Primary navigation and the sidebar are visible from the `md` breakpoint up. Below it, the fixed bottom tab bar is shown instead.
- The item with `active: true` is marked with `aria-current="page"`. The tab bar highlights the first tab with `active: true`; with none active, no tab is highlighted.
- A tab with `loading: true` renders as a disabled skeleton.
- With `sidebar` set, a button in the header collapses and expands the sidebar (`15rem` expanded, `4.25rem` collapsed). The state is stored in `localStorage` under `graphite-sidebar-collapsed`.
- Without `sidebar`, the header and content use the `shell` width (`72rem` maximum).

## PageHeader

A page heading with an optional eyebrow, description and actions. Renders an `<h1>`.

| Prop | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `title` | `ReactNode` | Yes | | Heading content. |
| `eyebrow` | `ReactNode` | No | | Small line above the title. |
| `children` | `ReactNode` | No | | Description below the title. |
| `actions` | `ReactNode` | No | | Content aligned to the right of the heading. |

## Tabs

Page-level navigation tabs. Renders a scrollable Material UI tab list with `role="navigation"`. Each tab is a link rendered through the `UiProvider` link component.

| Prop | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `items` | `{ active: boolean; href: string; label: string }[]` | Yes | | The tabs. The first item with `active: true` is selected and gets `aria-current="page"`. |
| `label` | `string` | Yes | | Accessible name of the navigation. |

## Pagination

Page links for a paged list. Renders nothing when there is one page or fewer.

| Prop | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | Yes | | The current page. |
| `totalPages` | `number` | Yes | | Total number of pages. |
| `pageHref` | `(page: number) => string` | Yes | | Returns the link target for a page number. |
| `maxPages` | `number` | No | `Infinity` | Upper limit on the number of pages shown. The last page is `min(totalPages, maxPages)`. |

Items are links rendered through the `UiProvider` link component.
