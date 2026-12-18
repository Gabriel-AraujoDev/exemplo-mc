import { useState } from 'react'
import PageHeader from '../../components/PageHeader/PageHeader.jsx'
import { useApiData } from '../../hooks/useApiData.js'
import { loadFaqs } from '../../services/contentApi.js'
import styles from './FAQ.module.scss'

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)
  const { data: faqItems, loading, error } = useApiData(loadFaqs)

  const toggle = (index) => {
    setOpenIndex((current) => (current === index ? -1 : index))
  }

  return (
    <>
      <PageHeader
        eyebrow="FAQ"
        title="Perguntas frequentes"
        description="Tire suas dúvidas mais comuns sobre o servidor. Não encontrou o que procurava? Fale com a gente no Discord."
      />

      <section className="section">
        <div className="container">
          {loading && <p>Carregando perguntas...</p>}
          {error && <p role="alert">Não foi possível carregar o FAQ: {error}</p>}
          <div className={styles.list}>
            {faqItems.map((item, index) => {
              const isOpen = openIndex === index

              return (
                <div className={styles.item} key={item.question}>
                  <button
                    type="button"
                    className={styles.question}
                    aria-expanded={isOpen}
                    onClick={() => toggle(index)}
                  >
                    <span>{item.question}</span>
                    <span className={`${styles.icon} ${isOpen ? styles.iconOpen : ''}`}>
                      +
                    </span>
                  </button>

                  {isOpen && <p className={styles.answer}>{item.answer}</p>}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}

export default FAQ
