import styles from './StatusBar.module.scss'

const items = [
  {
    icon: '/images/status_on_verde_solido.png',
    title: 'Servidor Online',
    desc: 'Venha jogar agora!',
    tone: 'online',
  },
  {
    icon: '/images/White Group People Icon.png',
    title: '245',
    desc: 'Jogadores Online',
  },
  {
    icon: '/images/374d37146f8e631a2adb03fd6818b497.png',
    title: '1.20.4+',
    desc: 'Versão',
  },
  {
    icon: '/icons/Discord-Symbol-Blurple.svg',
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
