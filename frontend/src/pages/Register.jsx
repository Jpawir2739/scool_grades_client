import { useState } from 'react'
import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { Link, useNavigate } from 'react-router-dom'
import { register } from '../auth'
import Button from '../components/Button'
import ErrorMessage from '../components/ErrorMessage'
import Field from '../components/Field'
import { hasErrors, validateRegister } from '../validation'

export default function Register() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [error, setError] = useState('')

  function onSubmit(event) {
    event.preventDefault()
    const nextErrors = validateRegister(username, password)
    setErrors(nextErrors)
    if (hasErrors(nextErrors)) {
      setError('')
      return
    }
    const message = register(username, password)
    if (message) {
      setError(message)
      return
    }
    navigate('/login')
  }

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', px: 2 }}>
      <Paper
        component="form"
        onSubmit={onSubmit}
        elevation={0}
        sx={{
          width: '100%',
          maxWidth: 400,
          mx: 'auto',
          p: 4,
          border: '1px solid rgba(31, 78, 121, 0.12)',
        }}
      >
        <Stack spacing={1}>
          <Typography variant="h1">Регистрация</Typography>
          <Typography color="text.secondary" sx={{ mb: 1 }}>
            Пароль не короче 6 символов
          </Typography>
          <ErrorMessage message={error} />
          <Field
            label="Логин"
            name="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            autoComplete="username"
            error={errors.username}
          />
          <Field
            label="Пароль"
            name="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="new-password"
            error={errors.password}
          />
          <Button type="submit">Создать аккаунт</Button>
          <Typography variant="body2">
            Уже есть аккаунт? <Link to="/login">Вход</Link>
          </Typography>
        </Stack>
      </Paper>
    </Box>
  )
}
