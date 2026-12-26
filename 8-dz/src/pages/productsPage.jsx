
import styles from './productsPage.module.css'
import { Product } from './Product.jsx'
import { products } from './products.js'

export const ProductsPage = () => {
  return (
    <main className={styles.page}>
      <header className={styles.intro}>
        <p className={styles.eyebrow}>Curated tech</p>
        <h1 className={styles.title}>Products</h1>
        <p className={styles.subtitle}>
          Find the right tech for work, play, and everything in between.
        </p>
      </header>
      <ul className={styles.grid}>
        {products.map((product) => (
          <Product key={product.id} product={product} />
        ))}
      </ul>
    </main>
  )
}
