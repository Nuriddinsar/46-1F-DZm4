import { Todo } from "../Todo/Todo";
import s from "./TodoList.module.css";

export const TodoList = ({ todos, removeTodo, editTodo, toggleTodo }) => {
    return (
        <ul className={s.list}>
            {todos.map((todo) => (
                <Todo
                    key={todo.id}
                    {...todo}
                    removeTodo={removeTodo}
                    editTodo={editTodo}
                    toggleTodo={toggleTodo}
                />
            ))}
        </ul>
    );
};
