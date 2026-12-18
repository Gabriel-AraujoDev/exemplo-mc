import PageHeader from '../../components/PageHeader/PageHeader.jsx'
import { useApiData } from '../../hooks/useApiData.js'
import { loadPosts } from '../../services/contentApi.js'
import styles from './NewsPage.module.scss'

const tagClass = {
  Atualização: styles.update,
  Evento: styles.event,
  Manutenção: styles.maintenance,
}

function NewsPage() {
  const { data: posts, loading, error } = useApiData(loadPosts)
  const [featured, ...rest] = posts

  return (
    <>
      <PageHeader
        eyebrow="Notícias"
        title="Fique por dentro das novidades"
        description="Acompanhe atualizações, eventos e avisos importantes sobre o servidor."
      />

      <section className="section">
        <div className="container">
          {loading && <p>Carregando notícias...</p>}
          {error && <p role="alert">Não foi possível carregar as notícias: {error}</p>}
          {featured && (
            <article className={styles.featured}>
              <div className={styles.featuredThumb}>
                <img src={featured.image} alt={featured.title} />
              </div>
              <div className={styles.featuredBody}>
                <span className={`${styles.tag} ${tagClass[featured.tag] ?? ''}`}>
                  {featured.tag}
                </span>
                <h2>{featured.title}</h2>
                <p>{featured.desc}</p>
                <span className={styles.date}>{featured.date}</span>
              </div>
            </article>
          )}

          <div className={styles.list}>
            {rest.map((post, i) => (
              <article
                className={`${styles.row} ${i % 2 === 1 ? styles.rowReverse : ''}`}
                key={post.title}
              >
                <div className={styles.rowThumb}>
                  <img src={post.image} alt={post.title} />
                </div>
                <div className={styles.rowBody}>
                  <span className={`${styles.tag} ${tagClass[post.tag] ?? ''}`}>
                    {post.tag}
                  </span>
                  <h3>{post.title}</h3>
                  <p>{post.desc}</p>
                  <span className={styles.date}>{post.date}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default NewsPage
