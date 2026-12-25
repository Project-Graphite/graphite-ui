# Graphite UI

`@project-graphite/ui` is the shared design layer of Project Graphite: a set of design tokens, a dark Material UI theme and React components used by Graphite Console and Graphite Tracker.

![The Graphite UI colour tokens and buttons in the component preview](images/preview-palette.png)

## Capabilities

- Colour, font, radius, shadow and motion tokens in one `theme.css`, available as Tailwind utility classes such as `bg-surface`, `text-muted` and `border-line`.
- A dark Material UI theme built from the same colours, applied by `UiProvider`.
- React components built on Material UI: layout (`AppShell`, `PageHeader`, `Tabs`, `Pagination`), overlays (`Dialog`, `ConfirmDialog`, `Menu`, `Popover`), form fields, status and feedback components, and skeleton placeholders.
- Touch-friendly sizing through the `--touch` variable.
- Router independence: the package never imports a router. The app passes its own link component to `UiProvider`.

## At a glance

| Item | Value |
| :--- | :--- |
| Package | `@project-graphite/ui` |
| Version | 2.0.0 |
| Platform | Browser (React applications) |
| Stack | React 19, Material UI 9, Emotion 11, Tailwind CSS 4, TypeScript |
| Format | ES module, with type declarations |
| Licence | MIT |
| Distribution | GitHub release tarball (`project-graphite-ui-<version>.tgz`) |
| Source | [github.com/Project-Graphite/graphite-ui](https://github.com/Project-Graphite/graphite-ui) |

## Documentation

- [Installation](installation.md): requirements, installing a release tarball and checking the install.
- [Configuration](configuration.md): CSS loading, `UiProvider` props, the link component, peer dependencies and browser storage.
- [Tokens](tokens.md): the colour, type, radius, sizing, motion and layering tokens, and the CSS classes in `theme.css`.
- [Theme](theme.md): the Material UI theme and its palette mapping.
- [Components](components/README.md): the component reference, by group.
  - [Layout and navigation](components/layout.md): `AppShell`, `PageHeader`, `Tabs`, `Pagination`.
  - [Forms](components/forms.md): `Button`, `IconButton`, `TextField`, `TextAreaField`, `Select`, `Checkbox`, `Radio`, `Toggle`, `GridListbox`.
  - [Overlays](components/overlays.md): `Dialog`, `ConfirmDialog`, `Menu`, `Popover`.
  - [Content](components/content.md): `Icon`, `Meter`, `TagChip`, `SmoothImage`.
  - [Feedback and states](components/feedback.md): `EmptyState`, `ErrorState`, `OutageGate`, `SnackbarProvider`, skeletons.
  - [Helpers](components/helpers.md): `timeAgo`, `errorMessage`, `isAbortError`.
- [Development](development.md): repository layout, commands, the preview app, CI and releases.
