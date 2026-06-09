import { describe, expect, it } from "vitest";
import {
  EMPTY_TASKS_STATE,
  addTask,
  deleteTask,
  incrementActiveTaskProgress,
  selectActiveTask,
  toggleTaskCompleted,
  updateTask,
} from "@/lib/tasks";

describe("task logic", () => {
  it("adds a task and selects it when there is no active task", () => {
    const state = addTask(
      EMPTY_TASKS_STATE,
      { title: "  Write timer tests  ", estimatedPomodoros: 3 },
      "task-1",
      "2026-04-28T00:00:00.000Z",
    );

    expect(state.tasks).toHaveLength(1);
    expect(state.tasks[0]).toMatchObject({
      id: "task-1",
      title: "Write timer tests",
      estimatedPomodoros: 3,
      completedPomodoros: 0,
      completed: false,
    });
    expect(state.activeTaskId).toBe("task-1");
  });

  it("edits title and estimated pomodoros", () => {
    const state = addTask(
      EMPTY_TASKS_STATE,
      { title: "Draft", estimatedPomodoros: 2 },
      "task-1",
      "2026-04-28T00:00:00.000Z",
    );
    const updatedState = updateTask(
      state,
      "task-1",
      { title: "Draft focus brief", estimatedPomodoros: 5 },
      "2026-04-28T00:10:00.000Z",
    );

    expect(updatedState.tasks[0]).toMatchObject({
      title: "Draft focus brief",
      estimatedPomodoros: 5,
      updatedAt: "2026-04-28T00:10:00.000Z",
    });
  });

  it("deletes the active task and selects the next open task", () => {
    let state = addTask(
      EMPTY_TASKS_STATE,
      { title: "First", estimatedPomodoros: 1 },
      "task-1",
      "2026-04-28T00:00:00.000Z",
    );
    state = addTask(
      state,
      { title: "Second", estimatedPomodoros: 2 },
      "task-2",
      "2026-04-28T00:01:00.000Z",
    );
    state = selectActiveTask(state, "task-1");
    const nextState = deleteTask(state, "task-1");

    expect(nextState.tasks.map((task) => task.id)).toEqual(["task-2"]);
    expect(nextState.activeTaskId).toBe("task-2");
  });

  it("marks a task complete and keeps completed tasks from being active", () => {
    const state = addTask(
      EMPTY_TASKS_STATE,
      { title: "Ship", estimatedPomodoros: 1 },
      "task-1",
      "2026-04-28T00:00:00.000Z",
    );
    const completedState = toggleTaskCompleted(
      state,
      "task-1",
      "2026-04-28T00:02:00.000Z",
    );
    const selectedState = selectActiveTask(completedState, "task-1");

    expect(completedState.tasks[0].completed).toBe(true);
    expect(completedState.activeTaskId).toBeNull();
    expect(selectedState.activeTaskId).toBeNull();
  });

  it("increments completed pomodoros for the active open task", () => {
    let state = addTask(
      EMPTY_TASKS_STATE,
      { title: "Focus", estimatedPomodoros: 4 },
      "task-1",
      "2026-04-28T00:00:00.000Z",
    );
    state = incrementActiveTaskProgress(
      state,
      "2026-04-28T00:25:00.000Z",
    );

    expect(state.tasks[0].completedPomodoros).toBe(1);
  });
});
