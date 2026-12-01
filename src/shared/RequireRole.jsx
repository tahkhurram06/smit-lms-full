import { Navigate } from 'react-router-dom'
import { useAuth } from './AuthContext'

export default function RequireRole({ allow, children }) {
  const { role } = useAuth()
  if (role !== allow) return <Navigate to="/" replace />
  return children
}
