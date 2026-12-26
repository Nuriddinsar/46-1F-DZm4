import { useState } from "react";
import { Form } from "../components/Form/Form";
import { Search } from "../components/Search/Search";
import { TodoList } from "../components/TodoList/TodoList";
import { useTodos } from "../hooks/useTodos";
import s from "./App.module.css";

export const App = () => {
    const { addTodo, todos, removeTodo, editTodo, toggleTodo } = useTodos();
    const [searchQuery, setSearchQuery] = useState("");
    const completedCount = todos.filter((todo) => todo.completed).length;
    const uncompletedCount = todos.length - completedCount;
    const filteredTodos = todos.filter((todo) =>
        todo.title.toLocaleLowerCase().includes(searchQuery.trim().toLocaleLowerCase())
    );

    return (
        <main className={s.page}>
            <div className={s.container}>
                <header className={s.header}>
                    <span className={s.eyebrow}>ПЛАНЫ И ДЕЛА</span>
                    <h1 className={s.title}>Мои задачи</h1>
                    <p className={s.subtitle}>
                        Собери важные дела в одном месте и двигайся к цели шаг за шагом.
                    </p>
                </header>

                <section className={s.formSection} aria-labelledby="create-task-title">
                    <div className={s.sectionHeading}>
                        <h2 className={s.sectionTitle} id="create-task-title">
                            Новая задача
                        </h2>
                        <p className={s.sectionDescription}>
                            Заполни название и короткое описание.
                        </p>
                    </div>
                    <Form onSubmit={addTodo} />
                </section>

                <section className={s.listSection} aria-labelledby="todo-list-title">
                    <Search value={searchQuery} onChange={setSearchQuery} />
                    <div className={s.listHeading}>
                        <div>
                            <h2 className={s.sectionTitle} id="todo-list-title">
                                Список задач
                            </h2>
                            <p className={s.sectionDescription}>
                                Твои текущие планы
                            </p>
                        </div>
                        <div className={s.counts}>
                            <span className={s.count}>Всего: {todos.length}</span>
                            <span className={s.completedCount}>
                                Сделано: {completedCount}
                            </span>
                            <span className={s.uncompletedCount}>
                                Осталось: {uncompletedCount}
                            </span>
                        </div>
                    </div>
                    {filteredTodos.length > 0 ? (
                        <TodoList
                            todos={filteredTodos}
                            removeTodo={removeTodo}
                            editTodo={editTodo}
                            toggleTodo={toggleTodo}
                        />
                    ) : todos.length === 0 ? (
                        <div className={s.emptyState}>
                            <p className={s.emptyTitle}>Пока нет задач</p>
                            <p className={s.sectionDescription}>
                                Добавь первую задачу с помощью формы выше.
                            </p>
                        </div>
                    ) : (
                        <div className={s.emptyState}>
                            <p className={s.emptyTitle}>Ничего не найдено</p>
                            <p className={s.sectionDescription}>
                                Попробуй изменить запрос поиска.
                            </p>
                        </div>
                    )}
                </section>
            </div>
        </main>
    );
};
