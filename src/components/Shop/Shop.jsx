import styles from './Shop.module.scss'

const plans = [
  {
    name: 'VIP Rank',
    price: 'R$ 14,90',
    perks: ['Acesso a comandos exclusivos', 'Prefixo colorido', 'Entre outras vantagens...'],
  },
  {
    name: 'VIP Supremo',
    price: 'R$ 29,90',
    perks: ['Todas as vantagens +', 'Kits exclusivos', 'e muito mais!'],
    highlight: true,
  },
  {
    name: 'VIP Lendário',
    price: 'R$ 49,90',
    perks: ['Tudo do VIP Supremo +', 'Acesso a áreas especiais', 'e benefícios únicos!'],
  },
]

function Shop() {
  return (
    <section id="loja">
      <div className="section-head">
        <div>
          <p className="eyebrow">Loja</p>
          <h2>Adquira vantagens incríveis!</h2>
          <p>Melhore sua experiência no servidor com nossos VIPs.</p>
        </div>
        <button className="btn btn--outline">Ver todos os planos</button>
      </div>

      <div className={styles.grid}>
        {plans.map((plan) => (
          <article
            key={plan.name}
            className={`${styles.card} ${plan.highlight ? styles.highlight : ''}`}
          >
            <h3>{plan.name}</h3>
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
