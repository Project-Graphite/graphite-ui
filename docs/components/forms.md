# Forms

This page documents the form and action components: `Button`, `IconButton`, `TextField`, `TextAreaField`, `Select`, `Checkbox`, `Radio`, `Toggle` and `GridListbox`.

## Button

A Material UI `Button` with Graphite variants. Accepts every Material UI `ButtonProps` except `color`, `startIcon` and `variant`.

| Prop | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `variant` | `ButtonVariant` | No | `'secondary'` | Visual style. |
| `icon` | `IconName` | No | | Icon shown before the label, at 18px. See [Icon](content.md#icon). |

| `ButtonVariant` | Material UI mapping |
| :--- | :--- |
| `primary` | `contained` |
| `secondary` | `outlined` |
| `text` | `text` |
| `danger` | `contained` with `color="error"` |

## IconButton

An icon-only button. The `label` becomes both the accessible name and the tooltip (`title`). Accepts every Material UI `IconButtonProps` except `aria-label` and `children`.

| Prop | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `icon` | `IconName` | Yes | | Icon, at 18px. |
| `label` | `string` | Yes | | Value of `aria-label` and `title`. |
| `badge` | `number` | No | | Count shown on a badge, capped at `99+`. No badge is shown when the value is `0` or unset. |
| `href` | `string` | No | | Renders the button as a link. |
| `target` | `string` | No | | Link target. |
| `rel` | `string` | No | | Link relationship. |

## TextField

A single-line text input with a floating label, built on Material UI `TextField`. Accepts the attributes of `InputHTMLAttributes<HTMLInputElement>` plus the props below. The field is always full width.

| Prop | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `label` | `ReactNode` | Yes | | Field label. |
| `hint` | `ReactNode` | No | | Helper text below the field. |
| `error` | `string` | No | | Error message. Replaces `hint`, marks the field invalid and sets `aria-invalid`. |
| `type` | `string` | No | | Input type. |
| `autoFocus` | `boolean` | No | | Focuses the field on mount. Ignored inside a `Dialog` on devices whose primary pointer is coarse. |

`autoComplete`, `className`, `defaultValue`, `disabled`, `id`, `name`, `onBlur`, `onChange`, `onFocus`, `placeholder`, `required` and `value` apply to the field. Remaining input attributes apply to the `<input>` element.

## TextAreaField

A multi-line text input. Accepts the attributes of `TextareaHTMLAttributes<HTMLTextAreaElement>` and the same `label`, `hint`, `error` and `autoFocus` props as `TextField`.

| Prop | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rows` | `number` | No | | Minimum number of rows. The field grows with its content. |

## Select

A single-choice field. Renders a native-style Material UI select, or an autocomplete when `searchable` is set. Generic over the option value type `T extends string`.

| Prop | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `options` | `SelectOption<T>[]` | Yes | | The choices. |
| `label` | `ReactNode` | No | | Field label. With a label the field is full width. |
| `aria-label` | `string` | No | | Accessible name when there is no `label`. |
| `value` | `T \| ''` | No | | Controlled value. When set, the component does not keep its own state. |
| `defaultValue` | `T \| ''` | No | `''` | Initial value when uncontrolled. Restored when the enclosing form resets. |
| `onChange` | `(value: T) => void` | No | | Called with the new value. Not called when the selected option is chosen again. |
| `name` | `string` | No | | Form field name. With `searchable`, a hidden input carries the value. |
| `placeholder` | `string` | No | | Text shown when no option is selected. |
| `hint` | `ReactNode` | No | | Helper text. |
| `error` | `string` | No | | Error message. Replaces `hint`. |
| `disabled` | `boolean` | No | `false` | Disables the field. |
| `searchable` | `boolean` | No | `false` | Renders an autocomplete that filters options as the user types. |
| `quiet` | `boolean` | No | | Uses the borderless standard variant instead of the outlined variant. |
| `size` | `'default' \| 'small'` | No | | Control size. |
| `className` | `string` | No | | Class name of the root element. |

`SelectOption<T>`:

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `value` | `T` | Yes | Option value. Also the React key, so values must be unique. |
| `label` | `string` | Yes | Text shown for the option. |
| `hint` | `string` | No | Secondary text shown at the end of the option. |
| `leading` | `ReactNode` | No | Content shown before the label. |
| `disabled` | `boolean` | No | Prevents choosing the option. |

Searchable behaviour:

- The filter matches the typed words, case-insensitively, against the label, hint and value of each option.
- When nothing matches, the list shows `Nothing matches “<query>”.`
- The list opens on focus.
- Without a `label`, the field is `w-40` wide.

## Checkbox and Radio

A small Material UI checkbox or radio. Both accept the attributes of `InputHTMLAttributes<HTMLInputElement>` except `size` and `type`.

| Prop | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `label` | `ReactNode` | No | | Label shown beside the control. The component renders a `FormControlLabel` when set. |
| `checked` | `boolean` | No | | Controlled state. |
| `defaultChecked` | `boolean` | No | | Initial state when uncontrolled. |
| `disabled` | `boolean` | No | | Disables the control. |
| `name` | `string` | No | | Form field name. |
| `value` | `string` | No | | Form field value. |
| `onChange` | `ChangeEventHandler<HTMLInputElement>` | No | | Called when the state changes. |
| `className` | `string` | No | | Applied to the label wrapper when `label` is set, otherwise to the control. |

Other input attributes apply to the `<input>` element.

## Toggle

A labelled switch row. The row is a `<label>`, so clicking anywhere on it toggles the switch. Always controlled.

| Prop | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `label` | `string` | Yes | | Label text. |
| `checked` | `boolean` | Yes | | Current state. |
| `onChange` | `(checked: boolean) => void` | Yes | | Called with the new state. |
| `description` | `string` | No | | Secondary text below the label. |
| `disabled` | `boolean` | No | `false` | Disables the switch and dims the row. |

## GridListbox

A picker field that opens a popover with options laid out in a grid. Used for choices with many short options, grouped by heading. The component keeps its own state and submits the value through a hidden input.

| Prop | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `label` | `string` | Yes | | Field label and accessible name of the listbox. |
| `name` | `string` | Yes | | Name of the hidden input that carries the value. |
| `defaultValue` | `string` | Yes | | Initial value. Use `''` for no selection. |
| `emptyLabel` | `string` | Yes | | Label of the first option, which has the value `''`, and the text shown when nothing is selected. |
| `groups` | `GridGroup[]` | Yes | | The options, grouped under headings. |
| `columns` | `number` | No | `5` | Number of grid columns. |

```ts
interface GridGroup {
  label: string;
  options: Array<{ label: string; value: string; wide?: boolean }>;
}
```

An option with `wide: true` spans the full row.

Keyboard behaviour:

| Key | Action |
| :--- | :--- |
| `ArrowDown`, `Enter`, `Space` on the field | Opens the popover. |
| `ArrowLeft`, `ArrowRight` | Moves focus by one option. |
| `ArrowUp`, `ArrowDown` | Moves focus by one row (`columns` options). |
| `Home`, `End` | Moves focus to the first or last option. |

Choosing an option closes the popover and returns focus to the field.
