import s from "./Products.module.css";
import { Cart } from "../Cart/Cart";

export const Products = ({ products, onRemove, onEdit }) => {
  return (
    <section className={s.products}>
      <h2>Товары</h2>
      <Cart
        products={products}
        onRemove={onRemove}
        onEdit={onEdit}
      />
    </section>
  );
};
