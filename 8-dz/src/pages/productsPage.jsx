
import { useState } from 'react'
import styles from './productsPage.module.css'

export const ProductsPage = () => {
  const [products] = useState([
    {
      id: 1,
      name: 'Laptop',
      price: 79999,
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&w=480&q=80',
    },
    {
      id: 2,
      name: 'Smartphone',
      price: 49999,
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&w=480&q=80',
    },
    {
      id: 3,
      name: 'Headphones',
      price: 8999,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&w=480&q=80',
    },
    {
      id: 4,
      name: 'Keyboard',
      price: 5499,
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&w=480&q=80',
    },
    {
      id: 5,
      name: 'Mouse',
      price: 2999,
      image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&w=480&q=80',
    },
    {
      id: 6,
      name: 'Monitor',
      price: 24999,
      image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&w=480&q=80',
    },
  ])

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
          <li className={styles.card} key={product.id}>
            <img
              className={styles.image}
              src={product.image}
              alt={product.name}
              width="480"
              height="320"
              loading="lazy"
            />
            <div className={styles.details}>
              <h2 className={styles.productName}>{product.name}</h2>
              <p className={styles.price}>
                {product.price.toLocaleString('ru-RU')} ₽
              </p>
            </div>
          </li>
        ))}
      </ul>
    </main>
  )
}
