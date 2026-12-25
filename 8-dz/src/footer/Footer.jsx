
import { Link } from 'react-router'
import styles from './Footer.module.css'

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <p>© 2026 Tech Store</p>
      <nav className={styles.socials} aria-label="Social networks">
        <a className={styles.socialLink} href="https://t.me/" target="_blank" rel="noreferrer">
          Telegram
        </a>
        <a className={styles.socialLink} href="https://www.instagram.com/" target="_blank" rel="noreferrer">
          Instagram
        </a>
        <a className={styles.socialLink} href="https://www.whatsapp.com/" target="_blank" rel="noreferrer">
          WhatsApp
        </a>
      </nav>
      <Link className={styles.link} to="/contacts">Contact us</Link>
    </footer>
  )
}
