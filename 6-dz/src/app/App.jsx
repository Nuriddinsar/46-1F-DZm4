
import { Products } from '../components/Products/Products'
import { Form } from '../components/Form/Form'
import { useProducts } from '../hooks/useProducts'
import './styles/App.css'

function App() {
  const { products, addProduct, removeProduct, editProduct } = useProducts()

  return (
    <main>
      <Form onAdd={addProduct} />
      <Products
        products={products}
        onRemove={removeProduct}
        onEdit={editProduct}
      />
    </main>
  )
}

export default App
