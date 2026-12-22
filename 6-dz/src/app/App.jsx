
import { useState } from 'react'
import { Products } from '../components/Products/Products'
import { Form } from '../components/Form/Form'
import { Search } from '../components/Search/Search'
import { useProducts } from '../hooks/useProducts'
import './styles/App.css'

function App() {
  const { products, addProduct, removeProduct, editProduct } = useProducts()
  const [searchValue, setSearchValue] = useState('')

  const normalizedSearch = searchValue.trim().toLowerCase()
  const filteredProducts = normalizedSearch
    ? products.filter((product) =>
        product.title.toLowerCase().includes(normalizedSearch)
      )
    : products

  return (
    <main>
      <Form onAdd={addProduct} />
      <Search value={searchValue} onChange={setSearchValue} />
      <Products
        products={filteredProducts}
        onRemove={removeProduct}
        onEdit={editProduct}
      />
    </main>
  )
}

export default App
