import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAdminAuth } from '../context/AdminAuthContext.jsx'
import { useAdminToast } from './AdminToastProvider.jsx'
import styles from '../admin.module.scss'
export default function AdminLayout() {
  const { admin, logout } = useAdminAuth()
  const navigate = useNavigate()
  const { notify } = useAdminToast()
  async function handleLogout() {
    try { await logout(); navigate('/admin/login', { replace: true }) }
    catch (error) { console.error('[Rede MC admin] Falha ao encerrar sessão:', error); notify(error.message || 'Não foi possível encerrar a sessão.', 'error') }
  }
  return (
    <div className={styles.adminRoot}>
      <aside className={styles.sidebar}>
        <div className={styles.brand}><span className={styles.brandMark}>R</span><span>REDE MC<small>ADMIN PANEL</small></span></div>
        <nav className={styles.nav}>
          <NavLink to="/admin" end>Visão geral</NavLink>
          <NavLink to="/admin/products">Produtos</NavLink>
        </nav>
        <div className={styles.sidebarBottom}>
          <span className={styles.adminName}>{admin?.username}</span>
          <button className={styles.logoutButton} onClick={handleLogout}>Sair</button>
          <NavLink to="/" className={styles.backLink}>← Voltar ao site</NavLink>
        </div>
      </aside>
      <main className={styles.adminMain}><Outlet /></main>
    </div>
  )
}
