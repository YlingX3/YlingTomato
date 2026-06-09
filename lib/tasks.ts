export type Task = {
  id: string;
  title: string;
  estimatedPomodoros: number;
  completedPomodoros: number;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
};

export type TasksState = {
  tasks: Task[];
  activeTaskId: string | null;
};

export type TaskInput = {
  title: string;
  estimatedPomodoros: number;
};

export const EMPTY_TASKS_STATE: TasksState = {
  tasks: [],
  activeTaskId: null,
};

export function createTask(
  input: TaskInput,
  id: string,
  now: string,
): Task {
  return {
    id,
    title: normalizeTaskTitle(input.title),
    estimatedPomodoros: normalizeEstimatedPomodoros(input.estimatedPomodoros),
    completedPomodoros: 0,
    completed: false,
    createdAt: now,
    updatedAt: now,
  };
}

export function addTask(
  state: TasksState,
  input: TaskInput,
  id: string,
  now: string,
): TasksState {
  const task = createTask(input, id, now);

  return {
    tasks: [task, ...state.tasks],
    activeTaskId: state.activeTaskId ?? task.id,
  };
}

export function updateTask(
  state: TasksState,
  taskId: string,
  input: TaskInput,
  now: string,
): TasksState {
  return {
    ...state,
    tasks: state.tasks.map((task) =>
      task.id === taskId
        ? {
            ...task,
            title: normalizeTaskTitle(input.title),
            estimatedPomodoros: normalizeEstimatedPomodoros(
              input.estimatedPomodoros,
            ),
            updatedAt: now,
          }
        : task,
    ),
  };
}

export function deleteTask(state: TasksState, taskId: string): TasksState {
  const tasks = state.tasks.filter((task) => task.id !== taskId);
  const activeTaskId =
    state.activeTaskId === taskId
      ? getFirstOpenTaskId(tasks)
      : state.activeTaskId;

  return {
    tasks,
    activeTaskId,
  };
}

export function toggleTaskCompleted(
  state: TasksState,
  taskId: string,
  now: string,
): TasksState {
  let activeTaskId = state.activeTaskId;
  const tasks = state.tasks.map((task) => {
    if (task.id !== taskId) {
      return task;
    }

    const completed = !task.completed;

    if (completed && state.activeTaskId === taskId) {
      activeTaskId = null;
    }

    return {
      ...task,
      completed,
      updatedAt: now,
    };
  });

  return {
    tasks,
    activeTaskId: activeTaskId ?? getFirstOpenTaskId(tasks),
  };
}

export function selectActiveTask(
  state: TasksState,
  taskId: string,
): TasksState {
  const task = state.tasks.find((candidate) => candidate.id === taskId);

  if (!task || task.completed) {
    return state;
  }

  return {
    ...state,
    activeTaskId: task.id,
  };
}

export function incrementActiveTaskProgress(
  state: TasksState,
  now: string,
): TasksState {
  if (!state.activeTaskId) {
    return state;
  }

  return {
    ...state,
    tasks: state.tasks.map((task) =>
      task.id === state.activeTaskId && !task.completed
        ? {
            ...task,
            completedPomodoros: task.completedPomodoros + 1,
            updatedAt: now,
          }
        : task,
    ),
  };
}

export function getActiveTask(state: TasksState) {
  return (
    state.tasks.find((task) => task.id === state.activeTaskId) ?? null
  );
}

function getFirstOpenTaskId(tasks: Task[]) {
  return tasks.find((task) => !task.completed)?.id ?? null;
}

function normalizeTaskTitle(title: string) {
  return title.trim();
}

function normalizeEstimatedPomodoros(estimatedPomodoros: number) {
  return Math.max(1, Math.min(24, Math.round(estimatedPomodoros)));
}
