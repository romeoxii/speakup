import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

function Loading() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900" />
    </div>
  )
}

export function GuestRoute() {
  const { loading, isAuthenticated, isHr } = useAuth()
  if (loading) return <Loading />
  if (isAuthenticated) return <Navigate to={isHr ? '/hr' : '/'} replace />
  return <Outlet />
}

export function ProtectedRoute() {
  const { loading, isAuthenticated } = useAuth()
  if (loading) return <Loading />
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return <Outlet />
}

export function HrRoute() {
  const { loading, isAuthenticated, isHr } = useAuth()
  if (loading) return <Loading />
  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (!isHr) return <Navigate to="/not-allowed" replace />
  return <Outlet />
}

export function EmployeeRoute() {
  const { loading, isAuthenticated, isHr } = useAuth()
  if (loading) return <Loading />
  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (isHr) return <Navigate to="/hr" replace />
  return <Outlet />
}
