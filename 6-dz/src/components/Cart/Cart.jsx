import s from "./Cart.module.css";
import { useState } from "react";
import { EditProduct } from "../EditProduct/EditProduct";
import { DeleteAlertDialog } from "../ui/alert-dialog";

export const Cart = ({ products, onRemove, onEdit }) => {
  const [editingProduct, setEditingProduct] = useState(null);

  if (products.length === 0) {
    return <p className={s.empty}>Ничего не найдено</p>;
  }

  return (
    <>
      <div className={s.grid}>
        {products.map((product) => (
          <article className={s.card} key={product.id}>
            {product.img ? (
              <img src={product.img} alt={product.title} />
            ) : (
              <div className={s.placeholder}>Нет фото</div>
            )}

            <div className={s.cardBody}>
              <h3>{product.title}</h3>
              <p>{product.description}</p>
              <div className={s.bottom}>
                <strong>{product.price} ₽</strong>
                <div className={s.actions}>
                  <button type="button" onClick={() => setEditingProduct(product)}>
                    Редактировать
                  </button>
                  <DeleteAlertDialog
                    title={product.title}
                    onConfirm={() => onRemove(product.id)}
                  />
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {editingProduct && (
        <EditProduct
          product={editingProduct}
          onSave={onEdit}
          onClose={() => setEditingProduct(null)}
        />
      )}
    </>
  );
};