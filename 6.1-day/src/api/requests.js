import { $api } from "./api";

export const getTodos = async () => {
    const { data } = await $api.get('/todos');
    return data;
};

export const createTodo = async (todo) => {
    const { data } = await $api.post('/todos', todo);
    return data;
};

export const deleteTodo = async (id) => {
    await $api.delete(`/todos/${id}`);
};

export const updateTodo = async (id, updates) => {
    const { data } = await $api.patch(`/todos/${id}`, updates);
    return data;
};