"use client";

import { FormEvent, useState } from "react";
import { ListChecks, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TaskItem } from "@/components/task-item";
import { type Translation } from "@/lib/i18n";
import { type Task, type TaskInput } from "@/lib/tasks";

type TaskListProps = {
  tasks: Task[];
  copy: Translation;
  activeTaskId: string | null;
  hydrated: boolean;
  onCreateTask: (input: TaskInput) => void;
  onDeleteTask: (taskId: string) => void;
  onEditTask: (taskId: string, input: TaskInput) => void;
  onSelectTask: (taskId: string) => void;
  onToggleTaskComplete: (taskId: string) => void;
};

export function TaskList({
  tasks,
  copy,
  activeTaskId,
  hydrated,
  onCreateTask,
  onDeleteTask,
  onEditTask,
  onSelectTask,
  onToggleTaskComplete,
}: TaskListProps) {
  const [title, setTitle] = useState("");
  const [estimatedPomodoros, setEstimatedPomodoros] = useState(1);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);

  function handleAddTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim()) {
      return;
    }

    onCreateTask({
      title,
      estimatedPomodoros,
    });
    setTitle("");
    setEstimatedPomodoros(1);
  }

  return (
    <section className="glass-panel p-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold">{copy.tasks}</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {copy.activeFocusQueue}
          </p>
        </div>
      </div>

      <form className="mt-5 grid gap-3" onSubmit={handleAddTask}>
        <label className="grid gap-1 text-xs font-medium text-muted-foreground">
          {copy.task}
          <input
            className="h-10 rounded-lg border bg-background/80 px-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
            onChange={(event) => setTitle(event.target.value)}
            placeholder={copy.taskPlaceholder}
            value={title}
          />
        </label>
        <div className="grid grid-cols-[1fr_auto] gap-2">
          <label className="grid gap-1 text-xs font-medium text-muted-foreground">
            {copy.estimate}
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
          <Button
            className="self-end"
            disabled={!title.trim()}
            type="submit"
            variant="outline"
          >
            <Plus aria-hidden="true" className="h-4 w-4" />
            {copy.add}
          </Button>
        </div>
      </form>

      {!hydrated ? (
        <div className="mt-5 rounded-lg border border-border/70 bg-card/40 px-4 py-6 text-sm text-muted-foreground">
          {copy.loadingTasks}
        </div>
      ) : tasks.length === 0 ? (
        <div className="mt-5 rounded-lg border border-dashed border-border/80 bg-card/30 px-4 py-8 text-center">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-muted-foreground">
            <ListChecks aria-hidden="true" className="h-5 w-5" />
          </div>
          <h3 className="mt-3 text-sm font-medium">{copy.noTasks}</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {copy.noTasksDescription}
          </p>
        </div>
      ) : (
        <ul className="mt-5 grid gap-3">
          {tasks.map((task) => (
            <TaskItem
              active={task.id === activeTaskId}
              copy={copy}
              editing={task.id === editingTaskId}
              key={`${task.id}-${task.id === editingTaskId ? "editing" : "view"}`}
              onCancelEdit={() => setEditingTaskId(null)}
              onDelete={() => onDeleteTask(task.id)}
              onEdit={() => setEditingTaskId(task.id)}
              onSave={(input) => {
                onEditTask(task.id, input);
                setEditingTaskId(null);
              }}
              onSelect={() => onSelectTask(task.id)}
              onToggleComplete={() => onToggleTaskComplete(task.id)}
              task={task}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
