import styles from './PageHeader.module.scss'

function PageHeader({ eyebrow, title, description }) {
  return (
    <section className={styles.pageHeader}>
      <div className="container">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {description && <p className={styles.description}>{description}</p>}
      </div>
      <div className="pixel-divider" aria-hidden="true" />
    </section>
  )
}

export default PageHeader
