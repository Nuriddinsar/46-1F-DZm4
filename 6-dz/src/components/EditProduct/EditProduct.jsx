import { useState } from "react";
import s from "./EditProduct.module.css";

export const EditProduct = ({ product, onSave, onClose }) => {
  const [form, setForm] = useState({
    title: product.title ?? "",
    price: product.price ?? "",
    description: product.description ?? "",
    img: product.img ?? "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const saved = await onSave(product.id, {
      title: form.title.trim(),
      price: form.price,
      description: form.description.trim(),
      img: form.img.trim(),
    });

    if (saved) {
      onClose();
    }
  };

  return (
    <div className={s.overlay} onMouseDown={onClose}>
      <form
        className={s.modal}
        onSubmit={handleSubmit}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <h2>Редактирование товара</h2>

        <label>
          Название
          <input name="title" value={form.title} onChange={handleChange} required />
        </label>

        <label>
          Цена
          <input
            name="price"
            type="number"
            min="0"
            step="0.01"
            value={form.price}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Описание
          <textarea
            name="description"
            rows="4"
            value={form.description}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Ссылка на фото
          <input
            name="img"
            type="url"
            value={form.img}
            onChange={handleChange}
          />
        </label>

        <div className={s.actions}>
          <button type="button" onClick={onClose}>Отмена</button>
          <button type="submit">Сохранить</button>
        </div>
      </form>
    </div>
  );
};
