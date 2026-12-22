import Box from '@mui/material/Box'
import CircularProgress from '@mui/material/CircularProgress'

export default function Spinner({ size = 'button' }) {
  const px = size === 'page' ? 40 : 20
  if (size === 'page') {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
        <CircularProgress size={px} aria-label="Загрузка" />
      </Box>
    )
  }
  return <CircularProgress size={px} aria-label="Загрузка" />
}
