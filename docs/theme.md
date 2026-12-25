# Theme

The Graphite theme is a dark Material UI theme created by `createGraphiteTheme` in `src/theme.ts`, so that Material UI based components match the Tailwind surfaces built from the [tokens](tokens.md).

`createGraphiteTheme(link)` is not exported from the package root. `UiProvider` calls it and applies the result with Material UI's `ThemeProvider`.

## Theme settings

| Setting | Value |
| :--- | :--- |
| `cssVariables` | `{ nativeColor: true }` |
| `defaultColorScheme` | `dark` (the only colour scheme) |
| `shape.borderRadius` | `8` |
| `shadows` | All 25 entries are `none`. Overlays use `--shadow-popover` instead. |
| `transitions.duration.enteringScreen` | `220` |
| `transitions.duration.leavingScreen` | `160` |
| `typography.fontFamily` | `var(--font-sans)` |
| `MuiButtonBase` default `LinkComponent` | The `link` argument |

## Palette

Palette values reference the colour tokens as `var(--color-<name>)`.

| Palette entry | Token |
| :--- | :--- |
| `primary.main` | `ink` |
| `primary.light`, `primary.dark` | `#fff` |
| `primary.contrastText` | `paper` |
| `error.main`, `error.light` | `danger` |
| `error.dark` | `danger` mixed 80% with `#fff` |
| `info.main` | `muted` |
| `success.main` | `live` |
| `warning.main` | `wip` |
| `error`, `info`, `success`, `warning` `contrastText` | `paper` |
| `background.default` | `paper` |
| `background.paper` | `surface` |
| `text.primary` | `ink` |
| `text.secondary` | `muted` |
| `text.disabled` | `faint` |
| `divider` | `line` |
| `action.active` | `muted` |
| `action.hover`, `action.selected`, `action.focus`, `action.disabledBackground` | `line-soft` |
| `action.disabled` | `faint` |

## Component overrides

| Material UI component | Override |
| :--- | :--- |
| `MuiButton` | No elevation. Medium size has a minimum height of `2.25rem`. Contained primary hovers to `#fff`; contained error hovers to `danger` mixed with `#fff`. Outlined uses a `line` border; text uses `muted`. Buttons scale to `0.97` while pressed, unless the user prefers reduced motion. |
| `MuiIconButton` | `muted` colour, `line-soft` hover background, pressed scale. |
| `MuiChip` | Pressed scale on clickable chips; `line` border when outlined. |
| `MuiOutlinedInput` | `surface` background, `line` border, `muted` border on hover, `ink` border when focused, `faint` placeholder. |
| `MuiInputLabel`, `MuiFormHelperText` | `muted` label, `faint` helper text, `danger` helper text on error. |
| `MuiSelect` | Icon colour `muted`. |
| `MuiPaper` | `background-image: none`. |
| `MuiPopover`, `MuiMenu` | `Fade` transition. The popover paper gets a `line` border, `surface` background, `--shadow-popover` and `--radius-panel`. |
| `MuiMenuItem` | `muted` text; `line-soft` background and `ink` text on hover, focus and selection. |
| `MuiAutocomplete` | Same panel style as the popover; `muted` options. |
| `MuiDialog` | `paper` background, `line` border, `--radius-card`. |
| `MuiBackdrop` | Visible backdrops use `paper` at 80% with a 4px blur. |
| `MuiListItemButton` | `line-soft` background on hover and selection. |
| `MuiSwitch` | `ink` track when checked, `line` track otherwise. |
| `MuiCheckbox`, `MuiRadio` | `muted`, `ink` when checked. |
| `MuiTab` | `muted`, `ink` on hover and selection. |
| `MuiToggleButton` | `line` border; selected state is `ink` on `paper`. Small size has a minimum height of `2.25rem`. |
| `MuiAlert` | Standard alerts get a left accent in `danger`, `live`, `wip` or `muted` for the error, success, warning and info severities. |
| `MuiSnackbarContent` | Panel style with `--radius-panel`. |
| `MuiSkeleton` | `line-soft` background and a `line` wave. |
| `MuiLinearProgress` | `line-soft` track and rounded bar. |
| `MuiBadge` | Dot badges get a 2px `paper` border. |
| `MuiPaginationItem` | `muted`; the selected item has a `line` border and `ink` text. |
| `MuiBottomNavigationAction` | `faint`, `ink` when selected. |
