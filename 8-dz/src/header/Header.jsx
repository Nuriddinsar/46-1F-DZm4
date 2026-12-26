import { Link } from 'react-router'
import styles from './Header.module.css'

export const Header = () => {
  return (
    <header className={styles.header}>
      <Link className={styles.brand} to="/">
        Tech Store
      </Link>
      <nav className={styles.navigation} aria-label="Main navigation">
        <Link className={styles.link} to="/">Home</Link>
        <Link className={styles.link} to="/products">Products</Link>
        <Link className={styles.link} to="/about">About</Link>
        <Link className={styles.link} to="/contacts">Contacts</Link>
      </nav>
    </header>
  )
}
