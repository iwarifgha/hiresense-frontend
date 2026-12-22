import { Navigate, Outlet } from 'react-router-dom'
import { useAuthViewModelStore } from '../view_model/auth/auth_vm'

export default function ProtectedRoute() {
  const isAuthenticated = useAuthViewModelStore((store) => Boolean(store.token))

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}