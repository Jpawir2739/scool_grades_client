import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { register } from '../auth'
import Button from '../components/Button'
import ErrorMessage from '../components/ErrorMessage'
import Field from '../components/Field'

export default function Register() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function onSubmit(event) {
    event.preventDefault()
    const message = register(username, password)
    if (message) {
      setError(message)
      return
    }
    navigate('/login')
  }

  return (
    <form className="login" onSubmit={onSubmit}>
      <h1>Регистрация</h1>
      <ErrorMessage message={error} />
      <Field
        label="Логин"
        name="username"
        value={username}
        onChange={(event) => setUsername(event.target.value)}
        autoComplete="username"
      />
      <Field
        label="Пароль"
        name="password"
        type="password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        autoComplete="new-password"
      />
      <Button type="submit">Создать аккаунт</Button>
      <p className="hint">
        Уже есть аккаунт? <Link to="/login">Вход</Link>
      </p>
    </form>
  )
}
