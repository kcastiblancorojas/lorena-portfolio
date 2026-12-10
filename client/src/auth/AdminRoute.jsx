import { Navigate } from 'react-router-dom'
import { useAuth } from './AuthContext.jsx'

// Wraps pages that only the admin may open
export default function AdminRoute({ children }) {
  const { user, isAdmin } = useAuth()
  if (!user) return <Navigate to="/signin" replace />
  if (!isAdmin) return <p className="form-error">Admin access only.</p>
  return children
}