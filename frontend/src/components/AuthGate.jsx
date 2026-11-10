import { Navigate, Outlet } from 'react-router-dom'
import { isLoggedIn } from '../auth'

export function GuestRoute() {
  if (isLoggedIn()) {
    return <Navigate to="/grades" replace />
  }
  return <Outlet />
}

export function PrivateRoute() {
  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />
  }
  return <Outlet />
}

export function HomeRedirect() {
  return <Navigate to={isLoggedIn() ? '/grades' : '/login'} replace />
}
