import { useEffect, useState } from "react";
import { createTodo, deleteTodo, getTodos, updateTodo } from "../api/requests";

export const useTodos = () => {
    const [todos, setTodos] = useState([]);

    const fetchTodos = async () => {
        try {
            const data = await getTodos();
            setTodos(data)
        } catch (err) {
            console.error('Ошибка при получении данных: ', err)
        };
    };

    const addTodo = async (todo) => {
        try {
            const created = await createTodo(todo);
            setTodos(prev => [...prev, created]);
        } catch (err) {
            console.error('Ошибка при создании задачи: ', err);
        }
    };

    const removeTodo = async (id) => {
        try {
            await deleteTodo(id);
            setTodos((prev) => prev.filter((todo) => todo.id !== id));
            return true;
        } catch (err) {
            console.error("Ошибка при удалении задачи:", err);
            return false;
        }
    };

    const editTodo = async (id, updates) => {
        try {
            const updated = await updateTodo(id, updates);
            setTodos((prev) =>
                prev.map((todo) => (todo.id === id ? updated : todo))
            );
            return true;
        } catch (err) {
            console.error("Ошибка при изменении задачи:", err);
            return false;
        }
    };

    const toggleTodo = async (id, completed) => {
        return editTodo(id, { completed });
    };

    useEffect(() => {
        fetchTodos();
    }, [])

    return { todos, addTodo, removeTodo, editTodo, toggleTodo }

};