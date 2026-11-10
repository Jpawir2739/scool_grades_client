import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { logout } from '../auth'

export default function ProtectedLayout() {
  const navigate = useNavigate()

  function onLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="page">
      <header className="header">
        <nav className="nav">
          <NavLink to="/grades">Журнал оценок</NavLink>
          <NavLink to="/second-form">Ученики</NavLink>
        </nav>
        <button type="button" onClick={onLogout}>
          Выйти
        </button>
      </header>
      <Outlet />
    </div>
  )
}
