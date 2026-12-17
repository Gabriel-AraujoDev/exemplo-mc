import styles from './Header.module.scss'

const links = [
  { label: 'Início', href: '#inicio', active: true },
  { label: 'Loja', href: '#loja' },
  { label: 'Regras', href: '#regras' },
  { label: 'Equipe', href: '#equipe' },
  { label: 'Notícias', href: '#noticias' },
  { label: 'FAQ', href: '#faq' },
]

function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href="#inicio" className={styles.logo}>
          <img src="/icons/minecraft-logo.svg" alt="Logo" className={styles.logoIcon} />
          <img src="/images/text-logo.png" alt="Rede MC" className={styles.logoTextIcon} />
        </a>

        <nav className={styles.nav}>
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={link.active ? styles.active : ''}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a href='https://discord.com' className="btn btn--outline">
          <img src="/icons/Discord-Logo-White.svg" alt="Discord" className={styles.discordIcon} />
        </a>
      </div>
    </header>
  )
}

export default Header
