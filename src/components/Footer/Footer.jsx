import { Link } from 'react-router-dom'
import styles from './Footer.module.scss'

const links = [
  { label: 'Início', to: '/' },
  { label: 'Loja', to: '/loja' },
  { label: 'Regras', to: '/regras' },
  { label: 'Equipe', to: '/equipe' },
  { label: 'FAQ', to: '/faq' },
]

const socials = [
  { name: 'Discord', icon: '/icons/social/discord.svg', href: 'https://discord.com' },
  { name: 'YouTube', icon: '/icons/social/youtube-color.svg', href: 'https://youtube.com' },
  { name: 'Instagram', icon: '/icons/social/instagram-color.svg', href: 'https://instagram.com' },
]

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.top}`}>
        <div className={styles.brand}>
          <Link to="/" className={styles.logo}>
            <img src="/icons/shared/minecraft-logo.svg" alt="Logo" className={styles.logoIcon} />
            <span>REDE MC</span>
          </Link>
          <p>Juntos, construímos algo maior.</p>
        </div>

        <nav className={styles.links}>
          {links.map((link) => (
            <Link to={link.to} key={link.label}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className={styles.socials}>
          {socials.map((social) => (
            <Link
              to={social.href}
              key={social.name}
              aria-label={social.name}
              className={styles.socialIcon}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={social.icon} alt="" />
            </Link>
          ))}
        </div>
      </div>

      <div className={`container ${styles.disclaimer}`}>
        <p>
          Este site é um projeto fictício, criado exclusivamente para fins de
          portfólio. Não é afiliado, endossado ou patrocinado pela Mojang
          Studios ou pela Microsoft.
        </p>
      </div>

      <div className={`container ${styles.bottom}`}>
        <span>© 2026 REDE MC. Todos os direitos reservados.</span>
        <span>Feito com ♥ por nossa comunidade.</span>
      </div>
    </footer>
  )
}

export default Footer
