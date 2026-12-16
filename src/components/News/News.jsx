import styles from './News.module.scss'

const posts = [
  {
    tag: 'Atualização',
    title: 'Nova área de mineração',
    desc: 'Agora você pode explorar uma nova área de mineração com recompensas incríveis.',
    date: '24 de Abr, 2025',
  },
  {
    tag: 'Evento',
    title: 'Evento de Páscoa!',
    desc: 'Participe do nosso evento especial e ganhe prêmios exclusivos!',
    date: '17 de Abr, 2025',
  },
]

function News() {
  return (
    <section id="noticias">
      <div className="section-head">
        <div>
          <p className="eyebrow">Notícias</p>
          <h2>Fique por dentro das novidades.</h2>
        </div>
        <button className="btn btn--outline">Ver todas</button>
      </div>

      <div className={styles.list}>
        {posts.map((post) => (
          <article className={styles.post} key={post.title}>
            {/* TODO: substituir por imagem real da notícia */}
            <div className={styles.thumb} />
            <div className={styles.body}>
              <span
                className={`${styles.tag} ${
                  post.tag === 'Evento' ? styles.event : styles.update
                }`}
              >
                {post.tag}
              </span>
              <h3>{post.title}</h3>
              <p>{post.desc}</p>
              <span className={styles.date}>{post.date}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default News
