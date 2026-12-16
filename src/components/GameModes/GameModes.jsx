import styles from './GameModes.module.scss'

const modes = [
  { title: 'Survival', desc: 'Sobreviva, construa e evolua com sua comunidade.' },
  { title: 'PvP', desc: 'Mostre suas habilidades nos combates.' },
  { title: 'Economia', desc: 'Trabalhe, compre e venda para se tornar o mais rico.' },
  { title: 'SkyBlock', desc: 'Construa sua ilha e evolua no skyblock.' },
]

function GameModes() {
  return (
    <section className="section" id="regras">
      <div className="container">
        <div className={styles.head}>
          <div>
            <p className="eyebrow">Nossos modos de jogo</p>
            <h2>O que você encontra por aqui?</h2>
          </div>
          <p className={styles.headDesc}>
            Diversão garantida em diversos modos, tudo em um só lugar!
          </p>
        </div>

        <div className={styles.grid}>
          {modes.map((mode) => (
            <article className={styles.card} key={mode.title}>
              {/* TODO: substituir por imagem real do modo */}
              <div className={styles.thumb} />
              <div className={styles.body}>
                <h3>{mode.title}</h3>
                <p>{mode.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default GameModes
