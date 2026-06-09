"use client";

import { useCallback, useMemo } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import {
  EMPTY_TASKS_STATE,
  addTask,
  deleteTask,
  getActiveTask,
  incrementActiveTaskProgress,
  selectActiveTask,
  toggleTaskCompleted,
  updateTask,
  type TaskInput,
} from "@/lib/tasks";

const TASKS_STORAGE_KEY = "tomato-flow.tasks";

export function useTasks() {
  const [state, setState, hydrated] = useLocalStorage(
    TASKS_STORAGE_KEY,
    EMPTY_TASKS_STATE,
  );

  const activeTask = useMemo(() => getActiveTask(state), [state]);

  const createTask = useCallback(
    (input: TaskInput) => {
      setState((currentState) =>
        addTask(currentState, input, createTaskId(), new Date().toISOString()),
      );
    },
    [setState],
  );

  const editTask = useCallback(
    (taskId: string, input: TaskInput) => {
      setState((currentState) =>
        updateTask(currentState, taskId, input, new Date().toISOString()),
      );
    },
    [setState],
  );

  const removeTask = useCallback(
    (taskId: string) => {
      setState((currentState) => deleteTask(currentState, taskId));
    },
    [setState],
  );

  const toggleComplete = useCallback(
    (taskId: string) => {
      setState((currentState) =>
        toggleTaskCompleted(currentState, taskId, new Date().toISOString()),
      );
    },
    [setState],
  );

  const selectTask = useCallback(
    (taskId: string) => {
      setState((currentState) => selectActiveTask(currentState, taskId));
    },
    [setState],
  );

  const incrementActiveTask = useCallback(() => {
    setState((currentState) =>
      incrementActiveTaskProgress(currentState, new Date().toISOString()),
    );
  }, [setState]);

  return {
    tasks: state.tasks,
    activeTask,
    activeTaskId: state.activeTaskId,
    hydrated,
    createTask,
    editTask,
    removeTask,
    toggleComplete,
    selectTask,
    incrementActiveTask,
  };
}

function createTaskId() {
  return globalThis.crypto?.randomUUID?.() ?? `task-${Date.now()}`;
}
