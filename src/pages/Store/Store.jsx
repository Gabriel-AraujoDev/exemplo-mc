import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../../components/PageHeader/PageHeader.jsx'
import { getProducts } from '../../services/api.js'
import styles from './Store.module.scss'
import { formatBrlPrice } from '../../utils/currency.js'

const sections = [
  { category: 'vip', title: 'Ranks VIP', description: 'Desbloqueie comandos, prefixos e áreas exclusivas.', icon: 'crown' },
  { category: 'kit', title: 'Kits', description: 'Comece com o pé direito ou turbine seu inventário.', icon: 'toolbox' },
  { category: 'gemas', title: 'Gemas', description: 'Moeda do servidor para usar em eventos e na loja interna.', icon: 'diamond' },
]

function ProductCard({ product, icon }) {
  return (
    <article className={`${styles.card} ${product.tier ? styles[product.tier] : ''} ${product.highlight ? styles.highlight : ''}`}>
      <div className={styles.nameRow}>
        <span className={`${styles.icon} ${styles[icon]} ${product.tier ? styles[product.tier] : ''}`} aria-hidden="true" />
        <h3>{product.name}</h3>
      </div>
      {product.perks?.length > 0 && <ul>{product.perks.map((perk) => <li key={perk}>{perk}</li>)}</ul>}
      <strong className={styles.price}>{formatBrlPrice(product.price)}</strong>
      <Link className="btn btn--primary btn--block" to={`/loja/${product.id}`}>Ver produto</Link>
    </article>
  )
}

function Store() {
  const [products, setProducts] = useState([])
  const [status, setStatus] = useState('loading')
  const [retry, setRetry] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    getProducts({ signal: controller.signal })
      .then((data) => { setProducts(data); setStatus('success') })
      .catch((error) => { if (error.name !== 'AbortError') setStatus('error') })
    return () => controller.abort()
  }, [retry])

  return (
    <>
      <PageHeader eyebrow="Loja" title="Adquira vantagens incríveis!" description="Melhore sua experiência no servidor com VIPs, kits e moeda do jogo. Todas as compras são processadas automaticamente." />
      <section className="section"><div className="container">
        {status === 'loading' && <p role="status">Carregando produtos...</p>}
        {status === 'error' && <div role="alert"><p>Não foi possível carregar os produtos.</p><button className="btn btn--outline" onClick={() => { setStatus('loading'); setRetry((value) => value + 1) }}>Tentar novamente</button></div>}
        {status === 'success' && products.length === 0 && <p>Nenhum produto disponível no momento.</p>}
        {status === 'success' && sections.map((section, index) => {
          const items = products.filter((product) => product.category === section.category)
          if (!items.length) return null
          return <div key={section.category}>
            {index > 0 && <div className="pixel-divider" aria-hidden="true" />}
            <div className={styles.sectionHead}><h2>{section.title}</h2><p>{section.description}</p></div>
            <div className={section.category === 'gemas' ? styles.currencyGrid : styles.grid}>{items.map((product) => <ProductCard key={product.id} product={product} icon={section.icon} />)}</div>
          </div>
        })}
      </div></section>
    </>
  )
}
export default Store
