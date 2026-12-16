import styles from './Footer.module.scss'

const links = ['Início', 'Loja', 'Regras', 'Equipe', 'Notícias', 'FAQ']
const socials = ['Discord', 'YouTube', 'Instagram']

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.top}`}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <span className={styles.logoIcon} />
            <span>EXEMPLO MC</span>
          </div>
          <p>Juntos, construímos algo maior.</p>
        </div>

        <nav className={styles.links}>
          {links.map((link) => (
            <a href="#" key={link}>
              {link}
            </a>
          ))}
        </nav>

        <div className={styles.socials}>
          {socials.map((social) => (
            <a href="#" key={social} aria-label={social} className={styles.socialIcon} />
          ))}
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <span>© 2026 Exemplo MC. Todos os direitos reservados.</span>
        <span>Feito com ♥ por nossa comunidade.</span>
      </div>
    </footer>
  )
}

export default Footer
