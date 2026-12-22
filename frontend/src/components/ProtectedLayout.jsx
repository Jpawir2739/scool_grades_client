import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { logout } from '../auth'

const navButtonSx = {
  color: 'inherit',
  '&.active': {
    backgroundColor: 'rgba(255, 253, 248, 0.16)',
  },
}

export default function ProtectedLayout() {
  const navigate = useNavigate()

  function onLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <Box sx={{ minHeight: '100vh' }}>
      <AppBar position="sticky" color="primary">
        <Toolbar sx={{ gap: 1 }}>
          <Typography variant="h6" sx={{ mr: 2, fontWeight: 700 }}>
            Журнал
          </Typography>
          <Button component={NavLink} to="/grades" sx={navButtonSx}>
            Оценки
          </Button>
          <Button component={NavLink} to="/second-form" sx={navButtonSx}>
            Ученики
          </Button>
          <Box sx={{ flexGrow: 1 }} />
          <Button color="inherit" onClick={onLogout}>
            Выйти
          </Button>
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg" sx={{ py: 3 }}>
        <Outlet />
      </Container>
    </Box>
  )
}
