# Content

This page documents the content and status components: `Icon`, `Meter`, `TagChip` and `SmoothImage`.

## Icon

An inline SVG icon drawn with a 24 by 24 view box and a `currentColor` stroke. Icons are decorative (`aria-hidden="true"`).

| Prop | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `IconName` | Yes | | The icon. |
| `size` | `number` | No | `20` | Width and height in pixels. |

The stroke width is `1.75`, or `2.6` for `more` and `grip`.

`IconName` is not exported from the package root. The accepted names are:

`alert`, `bell`, `board`, `bold`, `bookmark`, `calendar`, `check`, `check-mark`, `checklist`, `chevron-down`, `chevron-left`, `chevron-right`, `chevron-up`, `clock`, `code`, `compass`, `download`, `external`, `file`, `filter`, `folder`, `gamepad`, `gift`, `grip`, `heading-1`, `heading-2`, `highlight`, `home`, `info`, `italic`, `key`, `library`, `link`, `list`, `list-ordered`, `lock`, `mail`, `monitor`, `more`, `panel`, `pencil`, `plane`, `plus`, `quote`, `redo`, `refresh`, `repeat`, `search`, `settings`, `shield`, `sparkles`, `tag`, `target`, `trash`, `undo`, `upload`, `user`, `users`, `utensils`, `wallet`, `x`.

The `icon` props of `Button`, `IconButton`, `EmptyState` and the `icon` field of `ShellTab` take these names.

## Meter

A thin progress bar that shows how much is complete.

| Prop | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `label` | `string` | Yes | | Accessible name (`aria-label`). |
| `value` | `number` | Yes | | A fraction, where `0` is empty and `1` is full. Values are clamped to the range 0 to 1 for the bar. |

A `value` greater than `1` renders the bar in the error colour, to show an exceeded limit.

## TagChip

A small outlined chip with a coloured dot.

| Prop | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `label` | `string` | Yes | | Chip text. |
| `color` | `TagColor` | No | `'gray'` | The chip colour. |
| `href` | `string` | No | | Makes the chip a link, rendered through the `UiProvider` link component. |
| `onRemove` | `() => void` | No | | Shows a remove icon and calls the function when it is activated. |

`TagColor` is one of `gray`, `red`, `orange`, `yellow`, `green`, `teal`, `blue`, `purple` and `pink`. The values are listed under [Tag colours](../tokens.md#tag-colours).

## SmoothImage

An image that fades in once loaded. The component renders a skeleton and the `<img>` as siblings and positions the skeleton with `absolute inset-0`, so the parent needs `position: relative` and a size.

| Prop | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `src` | `string` | Yes | | Image URL. |
| `alt` | `string` | Yes | | Alternative text. |
| `fallback` | `ReactNode` | No | `null` | Rendered instead of the image when loading fails. |

Behaviour:

- The `<img>` fills its parent (`h-full w-full object-cover`) and has `loading="lazy"` and `referrerPolicy="no-referrer"`.
- A skeleton shows until the image loads. An image already complete at mount is shown at once.
- On error, the component renders `fallback`.
