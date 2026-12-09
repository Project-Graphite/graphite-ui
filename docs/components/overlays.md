# Overlays

This page documents the overlay components: `Dialog`, `ConfirmDialog`, `Menu` and `Popover`.

## Dialog

A modal dialog with a title and a close button. A mounted `Dialog` is open: render it conditionally to show and hide it.

| Prop | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `title` | `string` | Yes | | Heading, rendered as `<h2>` and used as the accessible name. |
| `onClose` | `() => void` | Yes | | Called when the dialog asks to close. |
| `children` | `ReactNode` | Yes | | Dialog content. |
| `eyebrow` | `string` | No | | Small line above the title. |
| `dismissible` | `boolean` | No | `true` | When `false`, the close button is hidden and Escape and backdrop clicks do not call `onClose`. |

Behaviour:

- On devices whose primary pointer is not coarse, focus moves to the first enabled `input`, `select` or `textarea` that is not hidden.
- Once a change event has occurred inside the dialog, a backdrop click no longer closes it, so edits are not lost by accident. Escape and the close button still call `onClose`.
- Fields inside a dialog do not autofocus on coarse-pointer devices.

## ConfirmDialog

A `Dialog` with a cancel button and a confirm button that runs an asynchronous action.

| Prop | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `title` | `string` | Yes | | Dialog title. |
| `confirmLabel` | `string` | Yes | | Label of the confirm button. |
| `onConfirm` | `() => Promise<void>` | Yes | | The action to run. |
| `onClose` | `() => void` | Yes | | Called on cancel, and after `onConfirm` resolves. |
| `children` | `ReactNode` | Yes | | Explanatory content. |
| `eyebrow` | `string` | No | | Small line above the title. |
| `tone` | `'danger'` | No | | Renders the confirm button with the `danger` variant. Without it the button is `primary`. |
| `cancelLabel` | `string` | No | `'Cancel'` | Label of the cancel button. |
| `busyLabel` | `string` | No | `'Working…'` | Label of the confirm button while `onConfirm` runs. |
| `errorFallback` | `string` | No | `'Could not finish this'` | Message shown when `onConfirm` rejects with a value that is not an `Error`. |

Behaviour:

- While `onConfirm` runs, both buttons are disabled and the confirm button shows `busyLabel`.
- When `onConfirm` resolves, `onClose` is called.
- When `onConfirm` rejects, an error banner shows the `Error` message (or `errorFallback`) and the buttons are enabled again. The dialog stays open.

## Menu

A button that opens a menu of links and actions, aligned to the right edge of the trigger.

| Prop | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `items` | `MenuItem[]` | Yes | | The menu entries. |
| `label` | `string` | Yes | | Accessible name of the menu. |
| `trigger` | `ReactNode` | Yes | | Content of the trigger button. |
| `triggerLabel` | `string` | Yes | | Accessible name of the trigger button. |
| `header` | `ReactNode` | No | | Non-interactive content above the items. |
| `triggerVariant` | `TriggerVariant` | No | | Renders the trigger as a `Button` variant, or an icon button for `'icon'`. Without it, the trigger is a plain `<button>`. |
| `triggerClassName` | `string` | No | `'avatar-button'` | Class of the plain trigger. Ignored when `triggerVariant` is set. |

```ts
type MenuItem = { label: string; separated?: boolean } & ({ href: string } | { onSelect: () => void });
```

- An item with `href` is a link rendered through the `UiProvider` link component.
- An item with `onSelect` closes the menu, then calls `onSelect`.
- `separated: true` draws a divider before the item.
- `label` is also the React key, so labels must be unique.

## Popover

A button that opens a panel containing arbitrary content.

| Prop | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `children` | `(close: () => void) => ReactNode` | Yes | | Render function for the panel content. `close` closes the panel. |
| `label` | `string` | Yes | | Accessible name of the panel (`role="dialog"`). |
| `trigger` | `ReactNode` | Yes | | Content of the trigger button. |
| `triggerLabel` | `string` | Yes | | Accessible name of the trigger button. |
| `align` | `'start' \| 'end'` | No | `'end'` | Aligns the panel with the left (`start`) or right (`end`) edge of the trigger. |
| `panelClassName` | `string` | No | `'popover-list'` | Class of the panel. |
| `triggerVariant` | `TriggerVariant` | No | `'icon'` | Trigger style. The default is `undefined` (a plain button) when `triggerClassName` is set. |
| `triggerClassName` | `string` | No | | Class of the trigger. |

## TriggerVariant

`TriggerVariant` is `ButtonVariant | 'icon'`: `'primary'`, `'secondary'`, `'text'`, `'danger'` or `'icon'`. The `'icon'` trigger is an icon button with the trigger label as its title. Button variants render a small `Button`.
