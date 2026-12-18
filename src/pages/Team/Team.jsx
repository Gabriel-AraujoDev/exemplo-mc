import PageHeader from '../../components/PageHeader/PageHeader.jsx'
import { useApiData } from '../../hooks/useApiData.js'
import { loadTeam } from '../../services/contentApi.js'
import styles from './Team.module.scss'

function Team() {
  const { data: teamMembers, loading, error } = useApiData(loadTeam)
  const owner = teamMembers.find((member) => member.role === 'Dono')

  return (
    <>
      <PageHeader
        eyebrow="Equipe"
        title="Quem faz a Rede MC acontecer"
        description="Conheça as pessoas por trás do servidor, responsáveis por manter tudo funcionando e a comunidade segura."
      />

      <section className="section">
        <div className="container">
          {loading && <p>Carregando equipe...</p>}
          {error && <p role="alert">Não foi possível carregar a equipe: {error}</p>}
          <div className={styles.grid}>
            <article className={styles.card}>
              <div className={styles.avatar}>
                <img
                  src={owner?.avatar ?? '/images/cleitinho.jpg'}
                  alt="Cleitinho"
                />
              </div>
              <h3>Cleitinho</h3>
              <span className={`${styles.role} ${styles.roleOwner}`}>
                Dono
              </span>
              <p>Fundador e responsável pela Rede MC.</p>
            </article>
          </div>
        </div>
      </section>
    </>
  )
}

export default Team