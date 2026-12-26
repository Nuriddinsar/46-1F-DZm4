import { Search as SearchIcon } from "lucide-react";
import s from "./Search.module.css";

export const Search = ({ value, onChange }) => {
    return (
        <div className={s.search}>
            <label className={s.label} htmlFor="todo-search">
                Поиск по названию
            </label>
            <div className={s.inputWrapper}>
                <SearchIcon className={s.icon} aria-hidden="true" />
                <input
                    id="todo-search"
                    className={s.input}
                    type="search"
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    placeholder="Введите название задачи"
                />
            </div>
        </div>
    );
};
