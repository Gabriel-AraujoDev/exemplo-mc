import styles from './StatusBar.module.scss'

const items = [
  {
    icon: '●',
    title: 'Servidor Online',
    desc: 'Venha jogar agora!',
    tone: 'online',
  },
  {
    icon: '👥',
    title: '245',
    desc: 'Jogadores Online',
  },
  {
    icon: '📦',
    title: '1.20.4+',
    desc: 'Versão',
  },
  {
    icon: '🎮',
    title: 'Entre no nosso Discord',
    desc: 'Fique por dentro de tudo!',
  },
]

function StatusBar() {
  return (
    <div className={styles.wrapper}>
      <div className={`container ${styles.grid}`}>
        {items.map((item) => (
          <div className={styles.item} key={item.title}>
            <span
              className={`${styles.icon} ${item.tone === 'online' ? styles.online : ''}`}
            >
              {item.icon}
            </span>
            <div>
              <strong>{item.title}</strong>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default StatusBar
