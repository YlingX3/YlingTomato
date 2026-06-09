import { describe, expect, it } from "vitest";
import {
  EMPTY_SESSIONS_STATE,
  addPomodoroSession,
  createPomodoroSession,
  formatFocusDuration,
  getRecentSessions,
  getTodaySessionStats,
} from "@/lib/sessions";

describe("session logic", () => {
  it("creates a Pomodoro session snapshot", () => {
    const session = createPomodoroSession(
      {
        taskId: "task-1",
        taskTitleSnapshot: "  Write analytics  ",
        durationSeconds: 1500,
      },
      "session-1",
      "2026-04-28T10:00:00.000Z",
    );

    expect(session).toEqual({
      id: "session-1",
      taskId: "task-1",
      taskTitleSnapshot: "Write analytics",
      durationSeconds: 1500,
      completedAt: "2026-04-28T10:00:00.000Z",
    });
  });

  it("prepends completed sessions", () => {
    let state = addPomodoroSession(
      EMPTY_SESSIONS_STATE,
      {
        taskId: null,
        taskTitleSnapshot: "First",
        durationSeconds: 1500,
      },
      "session-1",
      "2026-04-28T10:00:00.000Z",
    );
    state = addPomodoroSession(
      state,
      {
        taskId: "task-2",
        taskTitleSnapshot: "Second",
        durationSeconds: 1200,
      },
      "session-2",
      "2026-04-28T11:00:00.000Z",
    );

    expect(state.sessions.map((session) => session.id)).toEqual([
      "session-2",
      "session-1",
    ]);
  });

  it("calculates today's completed Pomodoros and focus time", () => {
    const sessions = [
      createPomodoroSession(
        {
          taskId: "task-1",
          taskTitleSnapshot: "Today one",
          durationSeconds: 1500,
        },
        "session-1",
        "2026-04-28T10:00:00.000Z",
      ),
      createPomodoroSession(
        {
          taskId: "task-2",
          taskTitleSnapshot: "Today two",
          durationSeconds: 1200,
        },
        "session-2",
        "2026-04-28T11:00:00.000Z",
      ),
      createPomodoroSession(
        {
          taskId: "task-3",
          taskTitleSnapshot: "Yesterday",
          durationSeconds: 1500,
        },
        "session-3",
        "2026-04-27T10:00:00.000Z",
      ),
    ];
    const stats = getTodaySessionStats(
      sessions,
      new Date("2026-04-28T12:00:00.000Z"),
    );

    expect(stats.completedPomodoros).toBe(2);
    expect(stats.focusSeconds).toBe(2700);
  });

  it("returns recent sessions in newest-first order", () => {
    const sessions = [
      createPomodoroSession(
        { taskId: null, taskTitleSnapshot: "Old", durationSeconds: 1 },
        "old",
        "2026-04-28T09:00:00.000Z",
      ),
      createPomodoroSession(
        { taskId: null, taskTitleSnapshot: "New", durationSeconds: 1 },
        "new",
        "2026-04-28T11:00:00.000Z",
      ),
      createPomodoroSession(
        { taskId: null, taskTitleSnapshot: "Mid", durationSeconds: 1 },
        "mid",
        "2026-04-28T10:00:00.000Z",
      ),
    ];

    expect(getRecentSessions(sessions, 2).map((session) => session.id)).toEqual([
      "new",
      "mid",
    ]);
  });

  it("formats focus duration without chart-heavy detail", () => {
    expect(formatFocusDuration(0)).toBe("0m");
    expect(formatFocusDuration(1500)).toBe("25m");
    expect(formatFocusDuration(6300)).toBe("1h 45m");
  });
});
