import { Todo } from "../Todo/Todo";
import s from "./TodoList.module.css";

export const TodoList = ({ todos, removeTodo }) => {
    return (
        <ul className={s.list}>
            {todos.map((todo) => (
                <Todo key={todo.id} {...todo} removeTodo={removeTodo} />
            ))}
        </ul>
    );
};
