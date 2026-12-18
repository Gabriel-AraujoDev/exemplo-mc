import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import styles from './Shop.module.scss'
import { getProducts } from '../../services/api.js'

function Shop() {
  const [products, setProducts] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    const controller = new AbortController()
    getProducts({ category: 'vip', signal: controller.signal })
      .then((data) => { setProducts(data); setStatus('success') })
      .catch((error) => { if (error.name !== 'AbortError') setStatus('error') })
    return () => controller.abort()
  }, [])

  return (
    <section>
      <div className="section-head">
        <div><p className="eyebrow">Loja</p><h2>Adquira vantagens incríveis!</h2><p>Melhore sua experiência no servidor com nossos VIPs.</p></div>
        <Link to="/loja" className="btn btn--outline">Ver todos os planos</Link>
      </div>
      {status === 'loading' && <p role="status">Carregando produtos...</p>}
      {status === 'error' && <p role="alert">Não foi possível carregar os produtos da loja.</p>}
      {status === 'success' && products.length === 0 && <p>Nenhum plano VIP disponível no momento.</p>}
      <div className={styles.grid}>
        {products.map((plan) => <article key={plan.id} className={`${styles.card} ${plan.tier ? styles[plan.tier] : ''} ${plan.highlight ? styles.highlight : ''}`}>
          <div className={styles.nameRow}><span className={`${styles.icon} ${plan.tier ? styles[plan.tier] : ''}`} aria-hidden="true" /><h3>{plan.name}</h3></div>
          <ul>{plan.perks.map((perk) => <li key={perk}>{perk}</li>)}</ul>
          <strong className={styles.price}>{plan.price}</strong>
          <Link className="btn btn--primary btn--block" to={`/loja/${plan.id}`}>Ver produto</Link>
        </article>)}
      </div>
    </section>
  )
}
export default Shop
