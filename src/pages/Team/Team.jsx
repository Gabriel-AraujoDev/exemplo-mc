import PageHeader from '../../components/PageHeader/PageHeader.jsx'
import { teamMembers } from '../../data/team.js'
import styles from './Team.module.scss'

function Team() {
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