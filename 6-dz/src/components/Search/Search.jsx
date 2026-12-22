import s from "./Search.module.css";

export const Search = ({ value, onChange }) => {
  return (
    <div className={s.search}>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Поиск по названию"
        aria-label="Поиск товаров по названию"
      />
    </div>
  );
};
