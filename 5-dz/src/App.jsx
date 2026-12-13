
import { useEffect, useState } from 'react';
import ProductCard from './ProductCard.jsx';


export default function App() {
  const [carts, setCarts] = useState([]);

  const getProducts = async () => {
    try {
      const response = await fetch('https://dummyjson.com/products');
      const data = await response.json();
      if (process.env.NODE_ENV === 'development') {
        console.log('Полученные данные:', data);
      }
      setCarts(data.products);
    } catch (err) {
      console.error('Ошибка при получении данных:', err);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div>
      <ProductCard products={carts} />
    </div>
  )
}
