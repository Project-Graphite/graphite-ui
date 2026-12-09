import InputAdornment from '@mui/material/InputAdornment';
import MuiTextField from '@mui/material/TextField';
import type { KeyboardEvent, Ref } from 'react';
import { Icon } from './Icon.js';

export function PickerField({
  fieldRef,
  label,
  onOpen,
  open,
  rootRef,
  value,
}: {
  fieldRef: Ref<HTMLInputElement>;
  label: string;
  onOpen: () => void;
  open: boolean;
  rootRef: Ref<HTMLDivElement>;
  value: string;
}) {
  return (
    <MuiTextField
      fullWidth
      inputRef={fieldRef}
      label={label}
      onClick={onOpen}
      ref={rootRef}
      slotProps={{
        htmlInput: {
          'aria-expanded': open,
          'aria-haspopup': 'listbox',
          className: 'cursor-pointer',
          onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => {
            if (['ArrowDown', 'Enter', ' '].includes(event.key)) {
              event.preventDefault();
              onOpen();
            }
          },
          readOnly: true,
        },
        input: {
          endAdornment: (
            <InputAdornment position="end">
              <Icon name="chevron-down" size={18} />
            </InputAdornment>
          ),
        },
      }}
      value={value}
    />
  );
}
