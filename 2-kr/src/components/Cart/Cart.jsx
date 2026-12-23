import styles from './Cart.module.css'

export const Cart = ({
  image,
  title,
  price,
  quantity = 0,
  onBuy,
  onIncrease,
  onDecrease,
}) => {
  return (
    <article className={styles.card}>
      <img className={styles.image} src={image} alt={title} />
      <div className={styles.content}>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.price}>{price} ₽</p>
        {quantity === 0 ? (
          <button className={styles.button} type="button" onClick={onBuy}>
            Купить
          </button>
        ) : (
          <div className={styles.quantityControls}>
            <button
              className={styles.quantityButton}
              type="button"
              aria-label={`Уменьшить количество: ${title}`}
              onClick={onDecrease}
            >
              −
            </button>
            <span className={styles.quantity}>{quantity}</span>
            <button
              className={styles.quantityButton}
              type="button"
              aria-label={`Увеличить количество: ${title}`}
              onClick={onIncrease}
            >
              +
            </button>
          </div>
        )}
      </div>
    </article>
  )
}
