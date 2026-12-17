import PageHeader from '../../components/PageHeader/PageHeader.jsx'
import { vipPlans, kitPlans, currencyPacks } from '../../data/plans.js'
import styles from './Store.module.scss'

function Store() {
  return (
    <>
      <PageHeader
        eyebrow="Loja"
        title="Adquira vantagens incríveis!"
        description="Melhore sua experiência no servidor com VIPs, kits e moeda do jogo. Todas as compras são processadas automaticamente."
      />

      <section className="section">
        <div className="container">
          <div className={styles.sectionHead}>
            <h2>Ranks VIP</h2>
            <p>Desbloqueie comandos, prefixos e áreas exclusivas.</p>
          </div>

          <div className={styles.grid}>
            {vipPlans.map((plan) => (
              <article
                key={plan.name}
                className={`${styles.card} ${styles[plan.tier]} ${plan.highlight ? styles.highlight : ''}`}
              >
                <div className={styles.nameRow}>
                  <span
                    className={`${styles.icon} ${styles.crown} ${styles[plan.tier]}`}
                    aria-hidden="true"
                  />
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
        </div>
      </section>

      <div className="container">
        <div className="pixel-divider" aria-hidden="true" />
      </div>

      <section className="section">
        <div className="container">
          <div className={styles.sectionHead}>
            <h2>Kits</h2>
            <p>Comece com o pé direito ou turbine seu inventário.</p>
          </div>

          <div className={styles.grid}>
            {kitPlans.map((plan) => (
              <article key={plan.name} className={styles.card}>
                <div className={styles.nameRow}>
                  <span className={`${styles.icon} ${styles.toolbox}`} aria-hidden="true" />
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
        </div>
      </section>

      <div className="container">
        <div className="pixel-divider" aria-hidden="true" />
      </div>

      <section className="section">
        <div className="container">
          <div className={styles.sectionHead}>
            <h2>Gemas</h2>
            <p>Moeda do servidor para usar em eventos e na loja interna.</p>
          </div>

          <div className={styles.currencyGrid}>
            {currencyPacks.map((pack) => (
              <article
                key={pack.name}
                className={`${styles.currencyCard} ${pack.highlight ? styles.highlight : ''}`}
              >
                <div className={styles.nameRow}>
                  <span className={`${styles.icon} ${styles.diamond}`} aria-hidden="true" />
                  <h3>{pack.name}</h3>
                </div>
                <strong className={styles.price}>{pack.price}</strong>
                <button className="btn btn--primary btn--block">Comprar agora</button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Store
