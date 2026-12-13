import Cart from './Cart.jsx'
import './loading.css'

export default function ProductCard({ products }) {
  return (
    <div style={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: '12px',
      alignItems: 'stretch',
      justifyContent: 'center',
      padding: '12px',
    }}>
        {products.map((product) => (
          <Cart key={product.id} product={product} />
        ))}
        {products.length === 0 && (
          <div className="loading" role="status" aria-label="Загрузка данных">
            <span>Загрузка данных</span>
            <span className="loading__dots" aria-hidden="true">
              <i></i>
              <i></i>
              <i></i>
            </span>
          </div>
        )}  
    </div>
  )
}
