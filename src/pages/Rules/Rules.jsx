import PageHeader from '../../components/PageHeader/PageHeader.jsx'
import { ruleCategories } from '../../data/rules.js'
import styles from './Rules.module.scss'

function Rules() {
  return (
    <>
      <PageHeader
        eyebrow="Regras"
        title="Regras do servidor"
        description="Para garantir uma boa experiência para todos, siga as regras abaixo. O descumprimento pode resultar em avisos, suspensões ou banimento permanente."
      />

      <section className="section">
        <div className="container">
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
