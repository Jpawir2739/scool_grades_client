import { createBrowserRouter } from 'react-router-dom'
import { GuestRoute, HomeRedirect, PrivateRoute } from './components/AuthGate'
import ProtectedLayout from './components/ProtectedLayout'
import GradesPage from './pages/GradesPage'
import Login from './pages/Login'
import Register from './pages/Register'
import StudentsPage from './pages/StudentsPage'

export const router = createBrowserRouter([
  { path: '/', element: <HomeRedirect /> },
  {
    element: <GuestRoute />,
    children: [
      { path: '/login', element: <Login /> },
      { path: '/register', element: <Register /> },
    ],
  },
  {
    element: <PrivateRoute />,
    children: [
      {
        element: <ProtectedLayout />,
        children: [
          { path: '/grades', element: <GradesPage /> },
          { path: '/second-form', element: <StudentsPage /> },
        ],
      },
    ],
  },
  { path: '*', element: <HomeRedirect /> },
])
