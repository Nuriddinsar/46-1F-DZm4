import { useState } from "react";
import s from "./Form.module.css";

const initialState = {
    title: "",
    description: "",
};

export const Form = ({ onSubmit }) => {
    const [form, setForm] = useState(initialState);

    const onChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!form.title || !form.description) return;

        const title = form.title.trim();
        const description = form.description.trim();
        const success = await onSubmit({
            title,
            description,
            completed: false
        });

        if(!success) setForm(initialState);
    };

    return (
        <form onSubmit={handleSubmit} className={s.form}>
            <label className={s.label} htmlFor="title">
                Введите название задачи
            </label>
            <input
                id="title"
                type="text"
                name="title"
                onChange={onChange}
                value={form.title}
                className={s.input}
                required
            />
            <label className={s.label} htmlFor="description">
                Введите описание задачи
            </label>
            <input
                id="description"
                type="text"
                name="description"
                onChange={onChange}
                value={form.description}
                className={s.input}
                required
            />
            <button className={s.btn} type="submit">
                Создать задачу
            </button>
        </form>
    );
};
