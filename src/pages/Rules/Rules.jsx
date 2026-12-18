import PageHeader from '../../components/PageHeader/PageHeader.jsx'
import { useApiData } from '../../hooks/useApiData.js'
import { loadRules } from '../../services/contentApi.js'
import styles from './Rules.module.scss'

function Rules() {
  const { data: ruleCategories, loading, error } = useApiData(loadRules)
  return (
    <>
      <PageHeader
        eyebrow="Regras"
        title="Regras do servidor"
        description="Para garantir uma boa experiência para todos, siga as regras abaixo. O descumprimento pode resultar em avisos, suspensões ou banimento permanente."
      />

      <section className="section">
        <div className="container">
          {loading && <p>Carregando regras...</p>}
          {error && <p role="alert">Não foi possível carregar as regras: {error}</p>}
          <div className={styles.grid}>
            {ruleCategories.map((group) => (
              <article className={styles.card} key={group.category}>
                <h3>{group.category}</h3>
                <ol>
                  {group.rules.map((rule) => (
                    <li key={rule}>{rule}</li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Rules
