"use client";

import { Check, Pencil, Save, Target, Trash2, X } from "lucide-react";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { type Translation } from "@/lib/i18n";
import { type Task, type TaskInput } from "@/lib/tasks";

type TaskItemProps = {
  task: Task;
  active: boolean;
  copy: Translation;
  editing: boolean;
  onCancelEdit: () => void;
  onDelete: () => void;
  onEdit: () => void;
  onSave: (input: TaskInput) => void;
  onSelect: () => void;
  onToggleComplete: () => void;
};

export function TaskItem({
  task,
  active,
  copy,
  editing,
  onCancelEdit,
  onDelete,
  onEdit,
  onSave,
  onSelect,
  onToggleComplete,
}: TaskItemProps) {
  const [title, setTitle] = useState(task.title);
  const [estimatedPomodoros, setEstimatedPomodoros] = useState(
    task.estimatedPomodoros,
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim()) {
      return;
    }

    onSave({
      title,
      estimatedPomodoros,
    });
  }

  if (editing) {
    return (
      <li className="rounded-lg border border-primary/50 bg-primary/10 p-3">
        <form className="grid gap-3" onSubmit={handleSubmit}>
          <label className="grid gap-1 text-xs font-medium text-muted-foreground">
            {copy.task}
            <input
              className="h-10 rounded-lg border bg-background/80 px-3 text-sm text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
              onChange={(event) => setTitle(event.target.value)}
              value={title}
            />
          </label>
          <label className="grid gap-1 text-xs font-medium text-muted-foreground">
            {copy.estimatedPomodoros}
            <input
              className="h-10 rounded-lg border bg-background/80 px-3 text-sm text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
              max={24}
              min={1}
              onChange={(event) =>
                setEstimatedPomodoros(Number(event.target.value))
              }
              type="number"
              value={estimatedPomodoros}
            />
          </label>
          <div className="flex justify-end gap-2">
            <Button
              onClick={onCancelEdit}
              size="sm"
              type="button"
              variant="ghost"
            >
              <X aria-hidden="true" className="h-4 w-4" />
              {copy.cancel}
            </Button>
            <Button disabled={!title.trim()} size="sm" type="submit">
              <Save aria-hidden="true" className="h-4 w-4" />
              {copy.save}
            </Button>
          </div>
        </form>
      </li>
    );
  }

  return (
    <li
      className={cn(
        "grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-lg border px-3 py-3 transition-colors sm:grid-cols-[auto_minmax(0,1fr)_auto]",
        active
          ? "border-primary/50 bg-primary/10"
          : "border-border/70 bg-card/40",
      )}
    >
      <button
        aria-label={
          task.completed ? copy.markTaskIncomplete : copy.markTaskComplete
        }
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors",
          task.completed
            ? "border-primary bg-primary text-primary-foreground"
            : "border-border bg-background/40 text-muted-foreground",
        )}
        onClick={onToggleComplete}
        type="button"
      >
        <Check aria-hidden="true" className="h-4 w-4" />
      </button>

      <div className="min-w-0">
        <p
          className={cn(
            "truncate text-sm font-medium",
            task.completed && "text-muted-foreground line-through",
          )}
        >
          {task.title}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {task.completedPomodoros}/{task.estimatedPomodoros} {copy.pomodoros}
        </p>
      </div>

      <div className="col-span-2 flex min-w-0 flex-wrap items-center justify-end gap-1 sm:col-span-1 sm:flex-nowrap">
        <Button
          className="min-w-0"
          disabled={task.completed}
          onClick={onSelect}
          size="sm"
          type="button"
          variant={active ? "secondary" : "ghost"}
        >
          <Target aria-hidden="true" className="h-4 w-4" />
          {active ? copy.active : copy.focus}
        </Button>
        <Button
          aria-label={`${copy.editTask}: ${task.title}`}
          onClick={onEdit}
          size="icon"
          title={copy.editTask}
          type="button"
          variant="ghost"
        >
          <Pencil aria-hidden="true" className="h-4 w-4" />
        </Button>
        <Button
          aria-label={`${copy.deleteTask}: ${task.title}`}
          onClick={onDelete}
          size="icon"
          title={copy.deleteTask}
          type="button"
          variant="ghost"
        >
          <Trash2 aria-hidden="true" className="h-4 w-4" />
        </Button>
      </div>
    </li>
  );
}
