import { useState } from "react";
import { AlertTriangle, Pencil, Trash2, X } from "lucide-react";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogMedia,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import s from "./Todo.module.css";

export const Todo = ({
    id,
    title,
    description,
    completed,
    removeTodo,
    editTodo,
    toggleTodo,
}) => {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [deleteError, setDeleteError] = useState("");
    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(title);
    const [editDescription, setEditDescription] = useState(description);
    const [isSaving, setIsSaving] = useState(false);
    const [editError, setEditError] = useState("");

    const handleToggle = async (event) => {
        await toggleTodo(id, event.target.checked);
    };

    const handleEdit = async (event) => {
        event.preventDefault();
        const nextTitle = editTitle.trim();
        const nextDescription = editDescription.trim();
        if (!nextTitle || !nextDescription) return;

        setIsSaving(true);
        setEditError("");
        const saved = await editTodo(id, {
            title: nextTitle,
            description: nextDescription,
        });
        setIsSaving(false);

        if (saved) {
            setIsEditing(false);
        } else {
            setEditError("Не удалось сохранить изменения.");
        }
    };

    const cancelEdit = () => {
        setEditTitle(title);
        setEditDescription(description);
        setEditError("");
        setIsEditing(false);
    };

    const handleDelete = async () => {
        setIsDeleting(true);
        setDeleteError("");

        const deleted = await removeTodo(id);

        setIsDeleting(false);
        if (deleted) {
            setIsDialogOpen(false);
        } else {
            setDeleteError("Не удалось удалить задачу. Попробуйте ещё раз.");
        }
    };

    return (
        <li className={`${s.li} ${completed ? s.completed : ""}`}>
            <label className={s.checkboxLabel}>
                <input
                    className={s.checkbox}
                    type="checkbox"
                    checked={Boolean(completed)}
                    onChange={handleToggle}
                    aria-label={`Отметить задачу «${title}»`}
                />
            </label>
            {isEditing ? (
                <form className={s.editForm} onSubmit={handleEdit}>
                    <input
                        className={s.editInput}
                        value={editTitle}
                        onChange={(event) => setEditTitle(event.target.value)}
                        placeholder="Название задачи"
                        required
                    />
                    <input
                        className={s.editInput}
                        value={editDescription}
                        onChange={(event) => setEditDescription(event.target.value)}
                        placeholder="Описание задачи"
                        required
                    />
                    {editError && (
                        <p className={s.editError} role="alert">{editError}</p>
                    )}
                    <div className={s.editActions}>
                        <Button
                            type="submit"
                            size="sm"
                            className={s.saveEdit}
                            disabled={isSaving}
                        >
                            {isSaving ? "Сохраняем..." : "Сохранить"}
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className={s.cancelEdit}
                            onClick={cancelEdit}
                            disabled={isSaving}
                        >
                            <X aria-hidden="true" />
                            Отмена
                        </Button>
                    </div>
                </form>
            ) : (
                <div className={s.details}>
                    <h3 className={s.title}>
                        <strong>название: </strong>
                        {title}
                    </h3>
                    <p className={s.description}>
                        <strong>описание: </strong>
                        {description}
                    </p>
                </div>
            )}
            {!isEditing && (
            <div className={s.actions}>
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className={s.edit}
                    onClick={() => setIsEditing(true)}
                >
                    <Pencil aria-hidden="true" />
                    Изменить
                </Button>
            <AlertDialog
                open={isDialogOpen}
                onOpenChange={(open) => {
                    setIsDialogOpen(open);
                    if (open) setDeleteError("");
                }}
            >
                <AlertDialogTrigger
                    render={
                        <Button
                            type="button"
                            variant="destructive"
                            size="sm"
                            className={s.delete}
                        />
                    }
                >
                    <Trash2 aria-hidden="true" />
                    Удалить
                </AlertDialogTrigger>
                <AlertDialogContent className="w-[calc(100%-2rem)] max-w-md gap-6 rounded-2xl border border-amber-400/15 bg-zinc-950 p-7 text-zinc-100 shadow-2xl data-[size=default]:max-w-md data-[size=default]:sm:max-w-md sm:w-full">
                    <AlertDialogHeader className="gap-2">
                        <AlertDialogMedia className="size-12 rounded-full bg-red-500/10 text-red-400">
                            <AlertTriangle className="size-6" aria-hidden="true" />
                        </AlertDialogMedia>
                        <AlertDialogTitle className="text-lg font-semibold tracking-tight text-zinc-50">
                            Удалить задачу?
                        </AlertDialogTitle>
                        <AlertDialogDescription className="leading-6 text-zinc-400">
                            Задача «{title}» будет удалена без возможности восстановления.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    {deleteError && (
                        <p className={s.deleteError} role="alert">
                            {deleteError}
                        </p>
                    )}
                    <AlertDialogFooter className="-mx-7 -mb-7 rounded-b-2xl border-white/10 bg-white/[0.03] p-5">
                        <AlertDialogCancel
                            className="h-11 min-w-28 rounded-lg border-white/15 bg-white/5 px-5 text-zinc-200 hover:bg-white/10 hover:text-white"
                            disabled={isDeleting}
                        >
                            Отмена
                        </AlertDialogCancel>
                        <AlertDialogAction
                            variant="destructive"
                            className="h-11 min-w-28 rounded-lg bg-red-600 px-5 text-white shadow-sm hover:bg-red-500"
                            onClick={handleDelete}
                            disabled={isDeleting}
                        >
                            {isDeleting ? "Удаляем..." : "Удалить"}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
            </div>
            )}
        </li>
    );
};