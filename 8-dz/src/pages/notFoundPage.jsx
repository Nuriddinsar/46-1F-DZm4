import { Link } from 'react-router'
import styles from './notFoundPage.module.css'

export const NotFoundPage = () => {
  return (
    <main className={styles.page}>
      <p className={styles.code}>404</p>
      <h1 className={styles.title}>Page not found</h1>
      <p className={styles.message}>
        The page you are looking for does not exist or may have moved.
      </p>
      <Link className={styles.link} to="/">
        Back to home
      </Link>
    </main>
  )
}
