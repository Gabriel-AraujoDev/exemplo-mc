import { Link } from 'react-router-dom'
import { vipPlans } from '../../data/plans.js'
import styles from './Shop.module.scss'

function Shop() {
  return (
    <section>
      <div className="section-head">
        <div>
          <p className="eyebrow">Loja</p>
          <h2>Adquira vantagens incríveis!</h2>
          <p>Melhore sua experiência no servidor com nossos VIPs.</p>
        </div>
        <Link to="/loja" className="btn btn--outline">
          Ver todos os planos
        </Link>
      </div>

      <div className={styles.grid}>
        {vipPlans.map((plan) => (
          <article
            key={plan.name}
            className={`${styles.card} ${styles[plan.tier]} ${plan.highlight ? styles.highlight : ''}`}
          >
            <div className={styles.nameRow}>
              <span className={`${styles.icon} ${styles[plan.tier]}`} aria-hidden="true" />
              <h3>{plan.name}</h3>
            </div>
            <ul>
              {plan.perks.map((perk) => (
                <li key={perk}>{perk}</li>
              ))}
            </ul>
            <strong className={styles.price}>{plan.price}</strong>
            <button className="btn btn--primary btn--block">Comprar agora</button>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Shop
