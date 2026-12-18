import { NavLink } from 'react-router-dom'
import { Link } from 'react-router-dom'
import styles from './Header.module.scss'

const links = [
  { label: 'Início', to: '/', end: true },
  { label: 'Loja', to: '/loja' },
  { label: 'Regras', to: '/regras' },
  { label: 'Equipe', to: '/equipe' },
  { label: 'FAQ', to: '/faq' },
]

function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <NavLink to="/" className={styles.logo}>
          <img src="/icons/shared/minecraft-logo.svg" alt="Logo" className={styles.logoIcon} />
          <img src="/images/header/text-logo.png" alt="Rede MC" className={styles.logoTextIcon} />
        </NavLink>

        <nav className={styles.nav}>
          {links.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              end={link.end}
              className={({ isActive }) => (isActive ? styles.active : '')}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <Link
          href="https://discord.com"
          className={`btn btn--outline--transparent ${styles.discordHeaderButton}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src="/icons/social/discord-white.svg" alt="Discord" className={styles.discordIcon} />
        </Link>
      </div>
    </header>
  )
}

export default Header
