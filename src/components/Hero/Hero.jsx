import styles from './Hero.module.scss'

function Hero() {
  return (
    <section className={styles.hero}>
      {/* TODO: trocar por uma imagem/fundo real em styles.bg (background-image) */}
      <div className={styles.bg} />
      <div className={styles.overlay} />

      <div className={`container ${styles.content}`}>
        <p className="eyebrow">Bem-vindo ao</p>

        <h1>
          <img src="/images/logo.png" alt="Logo da Rede MC" className={styles.logo}/>
        </h1>

        <p className={styles.subtitle}>
          Uma nova experiência de Minecraft com uma comunidade incrível!
        </p>

        <div className={styles.actions}>
          <button className="btn btn--primary">Entrar no Servidor</button>
          <button className="btn btn--outline">Acessar a Loja</button>
        </div>
      </div>
    </section>
  )
}

export default Hero
