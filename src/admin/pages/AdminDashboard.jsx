import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { adminRequest } from '../api.js'
import { useAdminToast } from '../components/AdminToastProvider.jsx'
import { formatBrlPrice } from '../../utils/currency.js'
import styles from '../admin.module.scss'

export default function AdminDashboard() {
  const [products, setProducts] = useState([])
  const { notify } = useAdminToast()
  useEffect(() => {
    let active = true
    adminRequest('/admin/products').then((items) => { if (active) setProducts(items) }).catch((cause) => {
      console.error('[Rede MC admin] Falha ao carregar resumo:', cause)
      if (active) notify(cause.message || 'Não foi possível carregar o resumo.', 'error')
    })
    return () => { active = false }
  }, [notify])
  return <>
    <header className={styles.pageHeader}><div><p className={styles.eyebrow}>PAINEL</p><h1>Visão geral</h1><p className={styles.muted}>Gerencie a loja da Rede MC em um só lugar.</p></div><Link className={styles.primaryButton} to="/admin/products/new">Adicionar produto</Link></header>
    <section className={styles.statsGrid}>
      <article className={styles.statCard}><span>Total de produtos</span><strong>{products.length}</strong><small>Cadastrados no PostgreSQL</small></article>
      <article className={styles.statCard}><span>Produtos VIP</span><strong>{products.filter((product) => product.category === 'vip').length}</strong><small>Categoria VIP</small></article>
      <article className={styles.statCard}><span>Outros produtos</span><strong>{products.filter((product) => product.category !== 'vip').length}</strong><small>Kits e gemas</small></article>
    </section>
    <section className={styles.panel}>
      <div className={styles.panelHeading}><div><h2>Produtos recentes</h2><p className={styles.muted}>Produtos disponíveis no catálogo.</p></div><Link to="/admin/products">Ver todos →</Link></div>
      {products.slice(0, 5).map((product) => <div className={styles.productRow} key={product.id}><div><strong>{product.name}</strong><small>{product.category.toUpperCase()} · {product.id}</small></div><span>{formatBrlPrice(product.price)}</span><Link to={`/admin/products/edit/${product.id}`}>Editar</Link></div>)}
    </section>
  </>
}
