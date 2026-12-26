import styles from './productsPage.module.css'

export const Product = ({ product }) => {
  return (
    <li className={styles.card}>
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
  )
}
