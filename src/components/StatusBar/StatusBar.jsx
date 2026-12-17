import styles from './StatusBar.module.scss'

const isServerOnline = true

const items = [
  {
    icon: '/images/status-bar/server-online.png',
    title: 'Servidor Online',
    desc: 'Venha jogar agora!',
    tone: 'online',
  },
  {
    icon: '/images/status-bar/players.png',
    title: '0',
    desc: 'Jogadores Online',
  },
  {
    icon: '/icons/shared/minecraft-logo.svg',
    title: '1.20.4+',
    desc: 'Versão',
  },
  {
    icon: '/icons/status-bar/discord.svg',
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
              <img src={item.icon} alt="" />
            </span>
            <div>
              <strong
                className={
                  item.tone === 'online'
                    ? isServerOnline
                      ? styles.statusOn
                      : styles.statusOff
                    : ''
                }
              >
                {item.tone === 'online'
                  ? isServerOnline
                    ? 'Servidor Online'
                    : 'Servidor Offline'
                  : item.title}
              </strong>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default StatusBar
