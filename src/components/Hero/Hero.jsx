import { Link } from 'react-router-dom'
import styles from './Hero.module.scss'

function Hero() {
  return (
    <section className={styles.hero}>

      <div className={styles.bg} />
      <div className={styles.overlay} />

      <div className={`container ${styles.content}`}>
        <p className={`eyebrow ${styles.greetings}`}>Bem-vindo ao</p>

        <h1>
          <img src="/images/hero/logo.png" alt="Logo da Rede MC" className={styles.logo}/>
        </h1>

        <p className={styles.subtitle}>
          Uma nova experiência de Minecraft com uma comunidade incrível!
        </p>

        <div className={styles.actions}>
          <button className="btn btn--primary">
            <img src="/icons/hero/play.svg" alt="" />
            Entrar no Servidor
          </button>
          <Link to="/loja" className="btn btn--outline">
            <img src="/icons/hero/cart.svg" alt="" />
            Acessar a Loja
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Hero
