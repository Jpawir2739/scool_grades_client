import { useState } from 'react'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { Link, useNavigate } from 'react-router-dom'
import { login, takeNotice } from '../auth'
import Button from '../components/Button'
import ErrorMessage from '../components/ErrorMessage'
import Field from '../components/Field'
import { hasErrors, validateLogin } from '../validation'

export default function Login() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [error, setError] = useState('')
  const [notice] = useState(() => takeNotice())

  function onSubmit(event) {
    event.preventDefault()
    const nextErrors = validateLogin(username, password)
    setErrors(nextErrors)
    if (hasErrors(nextErrors)) {
      setError('')
      return
    }
    if (login(username, password)) {
      setError('')
      navigate('/grades', { replace: true })
      return
    }
    setError('Неверный логин или пароль')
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
          <Typography variant="h1">Вход</Typography>
          <Typography color="text.secondary" sx={{ mb: 1 }}>
            Журнал школьных оценок
          </Typography>
          {notice ? <Alert severity="success">{notice}</Alert> : null}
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
            autoComplete="current-password"
            error={errors.password}
          />
          <Button type="submit">Войти</Button>
          <Typography variant="body2">
            Нет аккаунта? <Link to="/register">Регистрация</Link>
          </Typography>
        </Stack>
      </Paper>
    </Box>
  )
}
