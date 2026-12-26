import { Link } from 'react-router'
import styles from './mainPage.module.css'

const categories = [
  {
    id: 'laptops',
    title: 'Laptops',
    text: 'Powerful, portable choices for work and study.',
  },
  {
    id: 'phones',
    title: 'Phones',
    text: 'Modern smartphones for every day.',
  },
  {
    id: 'accessories',
    title: 'Accessories',
    text: 'Useful extras that complete your setup.',
  },
]

export const MainPage = () => {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>Welcome to Tech Store</p>
          <h1 className={styles.title}>Technology that makes life easier</h1>
          <p className={styles.subtitle}>
            Explore carefully selected devices and accessories for work,
            entertainment, and everyday use.
          </p>
          <Link className={styles.primaryLink} to="/products">
            Shop products
          </Link>
        </div>

        <div className={styles.heroVisual} aria-hidden="true">
          <div className={styles.orb}>
            <span className={styles.orbIcon}>⌁</span>
          </div>
        </div>
      </section>

      <section className={styles.categories} aria-labelledby="categories-title">
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>Browse the store</p>
          <h2 id="categories-title" className={styles.sectionTitle}>
            Find your next favorite
          </h2>
        </div>

        <div className={styles.grid}>
          {categories.map((category) => (
            <article className={styles.card} key={category.id}>
              <h3 className={styles.cardTitle}>{category.title}</h3>
              <p className={styles.cardText}>{category.text}</p>
              <Link className={styles.cardLink} to="/products">
                View products
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
