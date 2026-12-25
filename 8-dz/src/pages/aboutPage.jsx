import { Link } from 'react-router'
import styles from './aboutPage.module.css'

const values = [
  {
    id: 'selection',
    number: '01',
    title: 'Thoughtful selection',
    description: 'Everyday tech and accessories chosen for work, home, and downtime.',
  },
  {
    id: 'clarity',
    number: '02',
    title: 'Clear choices',
    description: 'Straightforward product details make it easier to find what fits.',
  },
  {
    id: 'support',
    number: '03',
    title: 'Friendly support',
    description: 'Questions are welcome. We are here to help you choose.',
  },
]

export const aboutPage = () => {
  return (
    <main className={styles.page}>
      <header className={styles.intro}>
        <p className={styles.eyebrow}>About the store</p>
        <h1 className={styles.title}>Tech that fits your life</h1>
        <p className={styles.subtitle}>
          We make it easier to find useful technology for everyday life, without
          the noise.
        </p>
      </header>

      <section className={styles.values} aria-label="What we value">
        {values.map((value) => (
          <article className={styles.card} key={value.id}>
            <span className={styles.number}>{value.number}</span>
            <h2 className={styles.cardTitle}>{value.title}</h2>
            <p className={styles.description}>{value.description}</p>
          </article>
        ))}
      </section>

      <section className={styles.callout}>
        <p>Need help finding the right product?</p>
        <Link className={styles.contactLink} to="/contacts">
          Get in touch
        </Link>
      </section>
    </main>
  )
}
