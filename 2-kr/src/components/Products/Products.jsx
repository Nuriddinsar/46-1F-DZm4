import { useState } from 'react'
import { Cart } from '../Cart/Cart'
import basketStyles from '../Basket/Basket.module.css'
import styles from './Products.module.css'

const initialProducts = [
  {
    id: 1,
    title: 'Красные кроссовки',
    price: 7990,
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    title: 'Наручные часы',
    price: 12500,
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    title: 'Беспроводные наушники',
    price: 5490,
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    title: 'Фотоаппарат',
    price: 28990,
    image:
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 5,
    title: 'Смарт-часы',
    price: 9990,
    image:
      'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 6,
    title: 'Смартфон',
    price: 34990,
    image:
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80',
  },
]

export const Products = () => {
  const [products] = useState(initialProducts)
  const [cartItems, setCartItems] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  const addToCart = (product) => {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id)

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }

      return [...currentItems, { ...product, quantity: 1 }]
    })
  }

  const changeQuantity = (productId, amount) => {
    setCartItems((currentItems) =>
      currentItems
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + amount }
            : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }

  const removeFromCart = (productId) => {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== productId),
    )
  }

  const itemCount = cartItems.reduce((total, item) => total + item.quantity, 0)
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  )

  return (
    <div className={styles.layout}>
      <div className={styles.grid}>
        {products.map((product) => (
          <Cart
            key={product.id}
            image={product.image}
            title={product.title}
            price={product.price}
            quantity={
              cartItems.find((item) => item.id === product.id)?.quantity ?? 0
            }
            onBuy={() => addToCart(product)}
            onIncrease={() => addToCart(product)}
            onDecrease={() => changeQuantity(product.id, -1)}
          />
        ))}
      </div>

      <button
        className={basketStyles.floatingButton}
        type="button"
        aria-label={`Корзина, товаров: ${itemCount}`}
        aria-expanded={isCartOpen}
        aria-controls="shopping-cart"
        onClick={() => setIsCartOpen((isOpen) => !isOpen)}
      >
        <svg
          className={basketStyles.cartIcon}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3 3h2l2.2 11.2a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.4L22 8H6"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="10" cy="20" r="1" fill="currentColor" />
          <circle cx="18" cy="20" r="1" fill="currentColor" />
        </svg>
        {itemCount > 0 && (
          <span className={basketStyles.badge} aria-hidden="true">
            {itemCount > 99 ? '99+' : itemCount}
          </span>
        )}
      </button>

      {isCartOpen && (
        <aside
          className={basketStyles.basketPanel}
          id="shopping-cart"
          aria-label="Корзина"
        >
          <div className={basketStyles.basketHeader}>
            <div className={basketStyles.basketTopLine}>
              <h2 className={basketStyles.basketTitle}>Корзина</h2>
              <button
                className={basketStyles.closeButton}
                type="button"
                aria-label="Закрыть корзину"
                onClick={() => setIsCartOpen(false)}
              >
                ×
              </button>
            </div>
            <p>
              Товаров: {itemCount} · Итого: {totalPrice.toLocaleString('ru-RU')} ₽
            </p>
            {cartItems.length > 0 && (
              <button
                className={basketStyles.clearButton}
                type="button"
                onClick={() => setCartItems([])}
              >
                Очистить корзину
              </button>
            )}
          </div>

          {cartItems.length === 0 ? (
            <p className={basketStyles.emptyMessage}>Корзина пуста</p>
          ) : (
            <ul className={basketStyles.cartList}>
              {cartItems.map((item) => (
                <li className={basketStyles.cartItem} key={item.id}>
                  <img
                    className={basketStyles.itemImage}
                    src={item.image}
                    alt={item.title}
                  />
                  <div className={basketStyles.cartItemDetails}>
                    <span className={basketStyles.cartItemName}>
                      {item.title} — {item.price.toLocaleString('ru-RU')} ₽
                    </span>
                    <div className={basketStyles.quantityControls}>
                      <button
                        className={basketStyles.quantityButton}
                        type="button"
                        aria-label={`Уменьшить количество: ${item.title}`}
                        onClick={() => changeQuantity(item.id, -1)}
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        className={basketStyles.quantityButton}
                        type="button"
                        aria-label={`Увеличить количество: ${item.title}`}
                        onClick={() => changeQuantity(item.id, 1)}
                      >
                        +
                      </button>
                      <button
                        className={basketStyles.removeButton}
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Удалить
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </aside>
      )}
    </div>
  )
}
