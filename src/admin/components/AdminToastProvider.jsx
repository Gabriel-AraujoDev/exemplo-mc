import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import styles from '../admin.module.scss'

const ToastContext = createContext(null)

export function AdminToastProvider({ children }) {
  const [toast, setToast] = useState(null)
  const timer = useRef(null)
  const dismiss = useCallback(() => {
    if (timer.current) clearTimeout(timer.current)
    timer.current = null
    setToast(null)
  }, [])
  const notify = useCallback((message, type = 'success') => {
    if (timer.current) clearTimeout(timer.current)
    setToast({ message, type, id: Date.now() })
    timer.current = setTimeout(() => setToast(null), 4200)
  }, [])
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])
  const value = useMemo(() => ({ notify, dismiss }), [notify, dismiss])
  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className={styles.toastViewport} aria-live="polite" aria-atomic="true">
        {toast && <div key={toast.id} className={`${styles.toast} ${toast.type === 'error' ? styles.toastError : styles.toastSuccess}`} role={toast.type === 'error' ? 'alert' : 'status'}>
          <span>{toast.message}</span>
          <button type="button" onClick={dismiss} aria-label="Fechar notificação">×</button>
        </div>}
      </div>
    </ToastContext.Provider>
  )
}

export function useAdminToast() {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useAdminToast deve ser usado dentro de AdminToastProvider')
  return context
}
