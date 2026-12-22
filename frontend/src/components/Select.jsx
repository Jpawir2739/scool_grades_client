import MenuItem from '@mui/material/MenuItem'
import TextField from '@mui/material/TextField'

export default function Select({
  label,
  name,
  value,
  onChange,
  options,
  error,
  emptyLabel,
}) {
  return (
    <TextField
      select
      label={label}
      name={name}
      value={value}
      onChange={onChange}
      error={Boolean(error)}
      helperText={error}
    >
      {emptyLabel ? <MenuItem value="">{emptyLabel}</MenuItem> : null}
      {options.map((option) => (
        <MenuItem key={option.value} value={option.value}>
          {option.label}
        </MenuItem>
      ))}
    </TextField>
  )
}
