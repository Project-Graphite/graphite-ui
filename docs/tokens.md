# Tokens

Design tokens are the CSS custom properties defined in `src/theme.css`, published as `@project-graphite/ui/theme.css`.

Tokens in the `@theme` block become Tailwind utilities through their namespace: `--color-surface` gives `bg-surface`, `text-surface` and `border-surface`, and `--text-h2` gives `text-h2`. Tokens in `:root` are plain CSS variables read with `var(--name)`.

## Colours

Defined in `@theme` as `--color-<name>`. The theme is dark only (`color-scheme: dark`).

| Token | Value | Use |
| :--- | :--- | :--- |
| `paper` | `#0c0c0e` | Page background, dialog background |
| `surface` | `#131316` | Panels, inputs, menus and popovers |
| `raised` | `#18181c` | Raised panels |
| `line` | `#26262c` | Borders |
| `line-soft` | `#1c1c21` | Dividers, hover and skeleton backgrounds |
| `ink` | `#e8e8ea` | Primary text, primary buttons, focus outline |
| `muted` | `#8b8b95` | Secondary text, icons |
| `faint` | `#7d7d87` | Placeholders, hints and disabled text |
| `danger` | `#f2a09a` | Errors |
| `live` | `#46b97a` | Success |
| `wip` | `#d7a54a` | Warning |
| `dormant` | `#6e6e78` | Status colour for inactive items |
| `highlight` | `#d7b24a` | Status colour for highlighted items |
| `overlay` | `color-mix(in srgb, var(--color-surface) 92%, transparent)` | Translucent surface |

## Tag colours

Defined as `--tag-color` inside the `.tag-<name>` classes used by `TagChip`.

| Class | Value |
| :--- | :--- |
| `tag-gray` | `#8b8b95` |
| `tag-red` | `#e5736b` |
| `tag-orange` | `#e0915a` |
| `tag-yellow` | `#d7b24a` |
| `tag-green` | `#5fbf7f` |
| `tag-teal` | `#4fb8b0` |
| `tag-blue` | `#6a9eea` |
| `tag-purple` | `#a388e8` |
| `tag-pink` | `#e07fb5` |

## Typography

| Token | Value |
| :--- | :--- |
| `--font-sans` | `ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif` |
| `--font-mono` | `ui-monospace, 'SF Mono', 'JetBrains Mono', Menlo, Consolas, monospace` |
| `--tracking-tight` | `-0.02em` |

The type scale is defined as `--text-<name>` with companion line-height, weight and letter-spacing variables.

| Class | Size | Line height | Weight | Letter spacing |
| :--- | :--- | :--- | :--- | :--- |
| `text-display` | `2.25rem` | `1.1` | `640` | `-0.02em` |
| `text-title` | `1.5rem` | `1.2` | `600` | `-0.02em` |
| `text-h2` | `1.125rem` | `1.3` | `600` | not set |
| `text-h3` | `0.9375rem` | `1.4` | `600` | not set |
| `text-body` | `0.9375rem` | `1.55` | not set | not set |
| `text-small` | `0.8125rem` | `1.5` | not set | not set |
| `text-micro` | `0.75rem` | `1.4` | not set | not set |

`body` uses `--text-body` and its line height.

## Radii

| Token | Value |
| :--- | :--- |
| `--radius-mark` | `0.3rem` |
| `--radius-field` | `0.5rem` |
| `--radius-panel` | `0.75rem` |
| `--radius-card` | `1rem` |

## Containers

| Token | Value |
| :--- | :--- |
| `--container-narrow` | `42rem` |
| `--container-default` | `72rem` |
| `--container-wide` | `90rem` |

## Shadow and easing

| Token | Value |
| :--- | :--- |
| `--shadow-popover` | `0 18px 40px -12px rgb(0 0 0 / 0.7)` |
| `--ease-settle` | `cubic-bezier(0.2, 0.8, 0.2, 1)` |

## Layout, sizing and motion variables

Defined in `:root`.

| Variable | Value | Description |
| :--- | :--- | :--- |
| `--header-height` | `4rem` | Height of the `AppShell` header. Also the sticky offset of the sidebar. |
| `--tab-bar-height` | `4.25rem` | Height of the mobile bottom tab bar. |
| `--space-1` | `0.25rem` | Spacing step. |
| `--space-2` | `0.5rem` | Spacing step. |
| `--space-3` | `0.75rem` | Spacing step. |
| `--space-4` | `1rem` | Spacing step. |
| `--space-6` | `1.5rem` | Spacing step. |
| `--space-8` | `2rem` | Spacing step. |
| `--space-12` | `3rem` | Spacing step. |
| `--control-sm` | `2.25rem` | Small control height. |
| `--control-md` | `2.75rem` | Medium control height. |
| `--touch` | `2.75rem` | Minimum touch target. |
| `--duration-fast` | `120ms` | Motion duration. |
| `--duration-base` | `160ms` | Motion duration. |
| `--duration-slow` | `240ms` | Motion duration. |
| `--z-header` | `30` | Layer value for the header level. |
| `--z-sheet` | `40` | Layer value for the sheet level. |
| `--z-overlay` | `50` | Layer value for the overlay level. |
| `--z-toast` | `60` | Layer value for the toast level. |

`:root` also sets `color-scheme: dark`, `accent-color: var(--color-ink)`, the page background and text colour, `font-family: var(--font-sans)`, `scroll-padding-top: 5rem` and `scrollbar-gutter: stable`.

## Utility classes

Defined with `@utility`.

| Class | Description |
| :--- | :--- |
| `shell` | Centres content in a column of `min(100% - 2rem, 72rem)`. |
| `page-title` | Large responsive page title: `clamp(1.95rem, 4.6vw, 2.6rem)`, weight `640`. |
| `page-heading` | Responsive page heading: `clamp(1.75rem, 4vw, 2.25rem)`, weight `640`. Used by `PageHeader`. |
| `mono-sm` | `--font-mono` at `0.82rem`. |

## Component classes

Defined in `@layer components`. The package components apply them; apps can use them directly.

| Class | Description |
| :--- | :--- |
| `skip-link` | Visually hidden link that appears on focus. |
| `eyebrow` | Small lowercase monospace label in `faint`. |
| `form-panel` | Bordered card up to `32rem` wide for forms. |
| `panel-rows`, `panel-row` | Bordered list of rows with soft dividers. |
| `toggle-row` | Bordered row with a label and a switch. Inside `panel-rows` it loses its own border. |
| `page-header`, `page-header-eyebrow`, `page-header-actions`, `page-header-description` | Parts of `PageHeader`. |
| `error-state`, `error-state-icon` | Parts of `ErrorState`. |
| `empty-state`, `empty-state-icon`, `empty-state-body`, `empty-state-action` | Parts of `EmptyState`. The variant is set with `data-variant`. |
| `banner`, `banner-icon`, `banner-body` | Error banner used inside `ConfirmDialog`. |
| `nav-link` | Navigation link with an underline that scales on hover and when `aria-current="page"`. |
| `app-header` | `AppShell` header. The bottom border and shadow appear on scroll where `animation-timeline: scroll()` is supported. |
| `shell-bar` | Header content padding when a sidebar is present. |
| `sidebar-panel` | Sticky sidebar, `15rem` wide, `4.25rem` when `data-collapsed="true"`. |
| `tab-bar` | Fixed bottom navigation. Reads `--tab-count` and `--tab-index`. |
| `page-tabs` | `Tabs` container. |
| `avatar-button` | Round `2.25rem` button. The default trigger of `Menu`. |
| `unread-dot` | `0.5rem` round marker in `ink`. |
| `popover-list` | `23rem` wide popover panel. The default `panelClassName` of `Popover`. |
| `snackbar-region` | Fixed region at the bottom right that holds snackbars. On screens narrower than `48rem`, it sits above the tab bar. |
| `scroll-x` | Horizontal scroller without a scrollbar, with edge fades where supported. |
| `chip-row` | Row of chips. Scrolls horizontally below `40rem` and wraps above. |
| `skeleton` | Placeholder block. Shimmers unless the user prefers reduced motion. |
| `tag-chip`, `tag-dot`, `tag-<colour>` | `TagChip` parts and colours. |
| `smooth-image` | Opacity, filter and transform transition used by `SmoothImage`. |

## Base styles

Defined in `@layer base`.

- `input`, `select` and `textarea` elements get a full-width surface style: `min-height: 2.75rem`, `line` border, `--radius-field`, and a `muted` border on hover. Elements with `aria-invalid="true"` get a `danger` border.
- Checkboxes and radios are custom-drawn at `1.125rem`; checked state uses `ink`.
- `summary` shows a chevron that rotates when the `details` element is open.
- `:focus-visible` draws a 2px `ink` outline with a 2px offset.

## Motion

Animations run inside `@media (prefers-reduced-motion: no-preference)`: `page-enter`, `fade-in`, `placeholder-in`, the shimmer of `skeleton`, overlay and dialog entrances, and smooth scrolling. With `prefers-reduced-motion: reduce`, view transition animations are disabled.
