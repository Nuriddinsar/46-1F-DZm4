import styles from './contactsPage.module.css'

export const contactsPage = () => {
  return (
    <main className={styles.page}>
      <header className={styles.intro}>
        <p className={styles.eyebrow}>We are here to help</p>
        <h1 className={styles.title}>Contacts</h1>
        <p className={styles.subtitle}>
          Questions about a product? Get in touch or find us on social media.
        </p>
      </header>

      <div className={styles.grid}>
        <section className={styles.card}>
          <h2 className={styles.cardTitle}>Call us</h2>
          <ul className={styles.phoneList}>
            <li>
              <a href="tel:+70000000001">+7 (000) 000-00-01</a>
            </li>
            <li>
              <a href="tel:+70000000002">+7 (000) 000-00-02</a>
            </li>
          </ul>
          <p className={styles.note}>Demo phone numbers</p>
        </section>

        <section className={styles.card}>
          <h2 className={styles.cardTitle}>Follow us</h2>
          <ul className={styles.socialList}>
            <li>
              <a href="https://t.me/" target="_blank" rel="noreferrer">
                Telegram
              </a>
            </li>
            <li>
              <a href="https://vk.com/" target="_blank" rel="noreferrer">
                VK
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
                Instagram
              </a>
            </li>
          </ul>
          <p className={styles.note}>Social network home pages</p>
        </section>
      </div>
    </main>
  )
}
