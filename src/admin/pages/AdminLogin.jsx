import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAdminAuth } from '../context/AdminAuthContext.jsx'
import { useAdminToast } from '../components/AdminToastProvider.jsx'
import styles from '../admin.module.scss'

export default function AdminLogin() {
  const { admin, loading, login } = useAdminAuth()
  const { notify } = useAdminToast()
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  if (!loading && admin) return <Navigate to="/admin" replace />

  async function submit(event) {
    event.preventDefault()
    setBusy(true)
    try {
      await login(identifier, password)
      navigate(location.state?.from || '/admin', { replace: true })
    } catch (cause) {
      console.error('[Rede MC admin] Falha na autenticação:', cause)
      notify(cause.message || 'Não foi possível entrar. Confira seus dados e tente novamente.', 'error')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className={styles.loginPage}>
      <form className={styles.loginCard} onSubmit={submit}>
        <div className={styles.brand}><span className={styles.brandMark}>R</span><span>REDE MC<small>PAINEL ADMINISTRATIVO</small></span></div>
        <p className={styles.eyebrow}>ACESSO SEGURO</p>
        <h1>Bem-vindo de volta</h1>
        <p className={styles.muted}>Entre para gerenciar a loja do servidor.</p>
        <label>Usuário ou e-mail<input autoComplete="username" value={identifier} onChange={(event) => setIdentifier(event.target.value)} required maxLength={254} /></label>
        <label>Senha<input type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required maxLength={128} /></label>
        <button className={styles.primaryButton} disabled={busy || loading}>{busy ? 'Entrando…' : 'Entrar'}</button>
        <a className={styles.backLink} href="/">← Voltar ao site</a>
      </form>
    </div>
  )
}
