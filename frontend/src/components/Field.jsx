import TextField from '@mui/material/TextField'

export default function Field({
  label,
  name,
  value,
  onChange,
  type = 'text',
  autoComplete,
  error,
  helperText,
  multiline = false,
  minRows,
  inputProps,
}) {
  return (
    <TextField
      label={label}
      name={name}
      value={value}
      onChange={onChange}
      type={type}
      autoComplete={autoComplete}
      error={Boolean(error)}
      helperText={error || helperText}
      multiline={multiline}
      minRows={minRows}
      slotProps={inputProps ? { htmlInput: inputProps } : undefined}
    />
  )
}
