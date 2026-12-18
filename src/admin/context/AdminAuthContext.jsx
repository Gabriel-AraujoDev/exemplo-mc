import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { adminLogin, adminLogout, getCurrentAdmin } from '../api.js'

const AdminAuthContext = createContext(null)
export function AdminAuthProvider({ children }) {
  const [admin, setAdmin] = useState(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    let active = true
    getCurrentAdmin().then((value) => { if (active) setAdmin(value) }).catch(() => { if (active) setAdmin(null) }).finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])
  const value = useMemo(() => ({
    admin,
    loading,
    login: async (identifier, password) => { const user = await adminLogin(identifier, password); setAdmin(user); return user },
    logout: async () => { await adminLogout(); setAdmin(null) },
  }), [admin, loading])
  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>
}
export function useAdminAuth() {
  const context = useContext(AdminAuthContext)
  if (!context) throw new Error('useAdminAuth must be used inside AdminAuthProvider')
  return context
}
