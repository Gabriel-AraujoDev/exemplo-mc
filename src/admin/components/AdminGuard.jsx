import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAdminAuth } from '../context/AdminAuthContext.jsx'
import styles from '../admin.module.scss'
export default function AdminGuard() {
  const { admin, loading } = useAdminAuth()
  const location = useLocation()
  if (loading) return <div className={styles.loading}>Checking administrator session…</div>
  if (!admin) return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />
  return <Outlet />
}
