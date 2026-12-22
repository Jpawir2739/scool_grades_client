import MuiButton from '@mui/material/Button'

export default function Button({
  children,
  loading = false,
  disabled = false,
  type = 'button',
  onClick,
  variant = 'contained',
  color = 'primary',
  startIcon,
}) {
  return (
    <MuiButton
      type={type}
      onClick={onClick}
      disabled={disabled}
      loading={loading}
      variant={variant}
      color={color}
      startIcon={startIcon}
    >
      {children}
    </MuiButton>
  )
}
