# Tokens and theme

`src/theme.css` defines the tokens in a Tailwind `@theme` block, so each one is also available as a utility class.

## Colours

| Token | Use |
| --- | --- |
| `paper` | The page background (`#0c0c0e`) |
| `surface`, `raised` | Panels and raised panels |
| `line`, `line-soft` | Borders and dividers |
| `ink` | Primary text |
| `muted`, `faint` | Secondary text |
| `danger`, `live`, `wip`, `dormant`, `highlight` | Status colours |

Use them as classes such as `bg-surface`, `text-muted` and `border-line`.

## Type, radii and containers

- Type scale: `display`, `title`, `h2`, `h3`, `body`, `small` and `micro`, from 2.25rem down to 0.75rem.
- Fonts: `--font-sans` and `--font-mono`.
- Radii: `mark` (0.3rem), `field` (0.5rem), `panel` (0.75rem) and `card` (1rem).
- Containers: `narrow` (42rem), `default` (72rem) and `wide` (90rem).
- A popover shadow and one easing curve, `--ease-settle`.

## Sizing

Controls use `--control-sm` (2.25rem) and `--control-md` (2.75rem). The touch target is `--touch` (2.75rem). List rows are `--row-height` (3rem) or `--row-height-dense` (2.5rem). The spacing steps are `--space-1` to `--space-12`.

## The Material UI theme

`src/theme.ts` exports `createGraphiteTheme(link)`, which builds a Material UI theme from the same colours, so MUI-based parts such as dialogs and popovers match the Tailwind surfaces. `UiProvider` applies it for you.
