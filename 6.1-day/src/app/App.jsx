import { Form } from "../components/Form/Form";
import { TodoList } from "../components/TodoList/TodoList";
import { useTodos } from "../hooks/useTodos";
import s from "./App.module.css";

export const App = () => {
    const { addTodo, todos, removeTodo, editTodo, toggleTodo } = useTodos();
    const completedCount = todos.filter((todo) => todo.completed).length;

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
                        </div>
                    </div>
                    {todos.length > 0 ? (
                        <TodoList
                            todos={todos}
                            removeTodo={removeTodo}
                            editTodo={editTodo}
                            toggleTodo={toggleTodo}
                        />
                    ) : (
                        <div className={s.emptyState}>
                            <p className={s.emptyTitle}>Пока нет задач</p>
                            <p className={s.sectionDescription}>
                                Добавь первую задачу с помощью формы выше.
                            </p>
                        </div>
                    )}
                </section>
            </div>
        </main>
    );
};
