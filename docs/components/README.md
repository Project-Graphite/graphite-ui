# Components

This reference lists every component, hook and helper exported from the root of `@project-graphite/ui`, with its props, types and defaults.

![Form fields in the component preview](../images/preview-fields.png)

## Conventions

- Everything is imported from the package root: `import { Button } from '@project-graphite/ui';`.
- Components must render inside [`UiProvider`](../configuration.md#uiprovider). Components that navigate use its `link` component.
- A prop without a default value in the tables is either required (the Required column says so) or has no default behaviour.
- Components that accept Material UI props (`Button`, `IconButton`) pass them through to the Material UI component.
- Class name strings mentioned in the tables are defined in [Tokens](../tokens.md).
- The component preview (`npm run preview:dev`) renders each component in each state. See [Development](../development.md).

## Groups

| Page | Exports |
| :--- | :--- |
| [Layout and navigation](layout.md) | `AppShell`, `PageHeader`, `Tabs`, `Pagination` |
| [Forms](forms.md) | `Button`, `IconButton`, `TextField`, `TextAreaField`, `Select`, `Checkbox`, `Radio`, `Toggle`, `GridListbox` |
| [Overlays](overlays.md) | `Dialog`, `ConfirmDialog`, `Menu`, `Popover` |
| [Content](content.md) | `Icon`, `Meter`, `TagChip`, `SmoothImage` |
| [Feedback and states](feedback.md) | `EmptyState`, `ErrorState`, `OutageGate`, `SnackbarProvider`, `useSnackbar`, `Skeleton`, `Placeholder`, `ListSkeleton`, `LinesSkeleton`, `FormSkeleton`, `FormPanelSkeleton`, `PageSkeleton`, `TabsSkeleton`, `actionSkeletonClass` |
| [Helpers](helpers.md) | `timeAgo`, `errorMessage`, `isAbortError` |
| [Configuration](../configuration.md) | `UiProvider`, `UiLinkProps` |

## Exported types

| Type | Defined for |
| :--- | :--- |
| `ShellNavItem`, `ShellTab` | `AppShell` |
| `ButtonVariant` | `Button` |
| `TriggerVariant` | `Menu` and `Popover` (`ButtonVariant` or `'icon'`) |
| `SelectOption` | `Select` |
| `GridGroup` | `GridListbox` |
| `TagColor` | `TagChip` |
| `UiLinkProps` | `UiProvider` |
