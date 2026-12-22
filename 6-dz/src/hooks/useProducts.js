import { useEffect, useState } from "react";
import {
  createProduct,
  deleteProduct,
  getProducts,
  updateProduct,
} from "../api/requests";

export const useProducts = () => {
  const [products, setProducts] = useState([]);

  const addProduct = async (product) => {
    try {
      const created = await createProduct(product);
      setProducts((prev) => [...prev, created]);
      return created;
    } catch (error) {
      console.error("Ошибка при создании товара:", error);
      return null;
    }
  };

  const removeProduct = async (id) => {
    try {
      await deleteProduct(id);
      setProducts((prev) => prev.filter((product) => product.id !== id));
      return true;
    } catch (error) {
      console.error("Ошибка при удалении товара:", error);
      return false;
    }
  };

  const editProduct = async (id, product) => {
    try {
      const updated = await updateProduct(id, product);
      setProducts((prev) =>
        prev.map((item) => (item.id === id ? updated : item))
      );
      return true;
    } catch (error) {
      console.error("Ошибка при редактировании товара:", error);
      return false;
    }
  };

  useEffect(() => {
    let active = true;

    const loadProducts = async () => {
      try {
        const data = await getProducts();
        if (active) {
          setProducts(data);
        }
      } catch (error) {
        console.error("Ошибка при получении данных:", error);
      }
    };

    loadProducts();

    return () => {
      active = false;
    };
  }, []);

  return { products, addProduct, removeProduct, editProduct };
};
