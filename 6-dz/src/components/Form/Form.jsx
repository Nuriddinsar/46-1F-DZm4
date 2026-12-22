import { useRef, useState } from "react";
import s from "./Form.module.css";

const initialForm = {
  title: "",
  price: "",
  description: "",
  img: "",
};

export const Form = ({ onAdd }) => {
  const [form, setForm] = useState(initialForm);
  const [uploadedImage, setUploadedImage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFile = (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      event.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setUploadedImage(String(reader.result));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setIsSubmitting(true);
    const created = await onAdd({
      title: form.title.trim(),
      price: form.price,
      description: form.description.trim(),
      img: uploadedImage || form.img.trim(),
    });

    setIsSubmitting(false);

    if (created) {
      setForm(initialForm);
      setUploadedImage("");
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const preview = uploadedImage || form.img.trim();

  return (
    <form className={s.form} onSubmit={handleSubmit}>
      <h1>Добавить товар</h1>

      <label className={s.field}>
        <span>Название</span>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Например: Наушники"
          required
        />
      </label>

      <label className={s.field}>
        <span>Цена</span>
        <input
          name="price"
          type="number"
          min="0"
          step="0.01"
          value={form.price}
          onChange={handleChange}
          placeholder="120"
          required
        />
      </label>

      <label className={s.field}>
        <span>Описание</span>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Краткое описание товара"
          rows="4"
          required
        />
      </label>

      <div className={s.imageFields}>
        <label className={s.field}>
          <span>Ссылка на фото</span>
          <input
            name="img"
            type="url"
            value={form.img}
            onChange={handleChange}
            placeholder="https://example.com/photo.jpg"
          />
        </label>

        <label className={s.uploadField}>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFile}
          />
          <span className={s.uploadIcon} aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M5 14v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4" />
            </svg>
          </span>
          <span>{uploadedImage ? "Фото загружено" : "Загрузить фото"}</span>
        </label>
      </div>

      {preview && (
        <div className={s.preview}>
          <img src={preview} alt="Предпросмотр товара" />
        </div>
      )}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Добавление..." : "Добавить товар"}
      </button>
    </form>
  );
};