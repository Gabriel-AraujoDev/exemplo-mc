import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { adminRequest } from '../api.js'
import { useAdminToast } from '../components/AdminToastProvider.jsx'
import AdminConfirmModal from '../components/AdminConfirmModal.jsx'
import { formatBrlPrice } from '../../utils/currency.js'
import styles from '../admin.module.scss'

export default function AdminProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const deleteLock = useRef(false)
  const headingRef = useRef(null)
  const { notify } = useAdminToast()
  const closeModal = useCallback(() => { if (!deleteLock.current) setSelectedProduct(null) }, [])

  const load = useCallback(async () => {
    setLoading(true)
    try {
      setProducts(await adminRequest('/admin/products'))
    } catch (cause) {
      console.error('[Rede MC admin] Falha ao carregar produtos:', cause)
      notify(cause.message || 'Não foi possível carregar os produtos.', 'error')
    } finally {
      setLoading(false)
    }
  }, [notify])

  useEffect(() => { load() }, [load])

  async function remove() {
    if (!selectedProduct || deleteLock.current) return
    deleteLock.current = true
    setDeleting(true)
    try {
      await adminRequest(`/admin/products/${encodeURIComponent(selectedProduct.id)}`, { method: 'DELETE' })
      setProducts((current) => current.filter((product) => product.id !== selectedProduct.id))
      setSelectedProduct(null)
      notify('Produto excluído com sucesso.')
    } catch (cause) {
      console.error('[Rede MC admin] Falha ao excluir produto:', cause)
      notify(cause.message || 'Não foi possível excluir o produto. Tente novamente.', 'error')
    } finally {
      deleteLock.current = false
      setDeleting(false)
    }
  }

  return <>
    <header className={styles.pageHeader}>
      <div><p className={styles.eyebrow}>CATÁLOGO</p><h1 ref={headingRef} tabIndex={-1}>Produtos</h1><p className={styles.muted}>Cadastre, edite e remova produtos da loja.</p></div>
      <Link className={styles.primaryButton} to="/admin/products/new">Adicionar produto</Link>
    </header>
    <section className={styles.panel}>
      {loading ? <p className={styles.empty}>Carregando produtos…</p> : products.length === 0 ? <p className={styles.empty}>Nenhum produto cadastrado.</p> : <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead><tr><th>Produto</th><th>Categoria</th><th>Preço</th><th>Destaque</th><th>Ações</th></tr></thead>
          <tbody>{products.map((product) => <tr key={product.id}>
            <td><strong>{product.name}</strong><small>{product.id}</small></td>
            <td><span className={styles.category}>{product.category}</span></td>
            <td>{formatBrlPrice(product.price)}</td>
            <td>{product.highlight ? 'Sim' : 'Não'}</td>
            <td className={styles.actions}><Link to={`/admin/products/edit/${product.id}`}>Editar</Link><button type="button" onClick={() => setSelectedProduct(product)}>Excluir</button></td>
          </tr>)}</tbody>
        </table>
      </div>}
    </section>
    {selectedProduct && <AdminConfirmModal product={selectedProduct} loading={deleting} onCancel={closeModal} onConfirm={remove} returnFocusRef={headingRef} />}
  </>
}
