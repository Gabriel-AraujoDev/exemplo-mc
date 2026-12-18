import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import PageHeader from '../../components/PageHeader/PageHeader.jsx'
import { getProduct } from '../../services/api.js'
import styles from './Store.module.scss'
import { formatBrlPrice } from '../../utils/currency.js'

function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    const controller = new AbortController()
    setStatus('loading')
    getProduct(id, { signal: controller.signal })
      .then((data) => { setProduct(data); setStatus('success') })
      .catch((error) => {
        if (error.name !== 'AbortError') setStatus(error.message === 'Product not found' ? 'not-found' : 'error')
      })
    return () => controller.abort()
  }, [id])

  if (status === 'loading') return <section className="section container"><p role="status">Carregando produto...</p></section>
  if (status === 'not-found') return <section className="section container"><h1>Produto não encontrado</h1><p>Este produto não existe ou não está mais disponível.</p><Link className="btn btn--outline" to="/loja">Voltar à loja</Link></section>
  if (status === 'error') return <section className="section container"><p role="alert">Não foi possível carregar este produto.</p><Link to="/loja">Voltar à loja</Link></section>

  return <>
    <PageHeader eyebrow="Loja" title={product.name} description="Confira os detalhes deste produto." />
    <section className="section"><div className="container"><article className={styles.card}>
      {product.perks?.length > 0 && <ul>{product.perks.map((perk) => <li key={perk}>{perk}</li>)}</ul>}
      <strong className={styles.price}>{formatBrlPrice(product.price)}</strong>
      <Link className="btn btn--outline" to="/loja">Voltar à loja</Link>
    </article></div></section>
  </>
}
export default ProductDetails
