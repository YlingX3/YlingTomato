import { describe, expect, it } from "vitest";
import {
  DEFAULT_TIMER_DURATIONS,
  applyTimerDurations,
  completeTimer,
  createInitialPomodoroState,
  formatTimerTime,
  getTimerSnapshot,
  pauseTimer,
  resetTimer,
  resumeTimer,
  startTimer,
  switchTimerMode,
} from "@/lib/pomodoro-timer";

describe("pomodoro timer logic", () => {
  it("uses the default 25 / 5 / 15 minute durations", () => {
    expect(DEFAULT_TIMER_DURATIONS).toEqual({
      pomodoro: 25 * 60,
      shortBreak: 5 * 60,
      longBreak: 15 * 60,
    });
  });

  it("starts from the current mode duration", () => {
    const state = createInitialPomodoroState();

    expect(state.mode).toBe("pomodoro");
    expect(state.status).toBe("idle");
    expect(state.remainingSeconds).toBe(25 * 60);
  });

  it("derives remaining time from timestamps while running", () => {
    const startedAt = 1_000;
    const state = startTimer(createInitialPomodoroState(), startedAt);
    const snapshot = getTimerSnapshot(state, startedAt + 90_000);

    expect(snapshot.remainingSeconds).toBe(23 * 60 + 30);
    expect(snapshot.elapsedSeconds).toBe(90);
    expect(snapshot.progress).toBeCloseTo(90 / (25 * 60));
  });

  it("marks a running timer complete after the expected end timestamp", () => {
    const startedAt = 1_000;
    const state = startTimer(createInitialPomodoroState(), startedAt);
    const snapshot = getTimerSnapshot(state, startedAt + 25 * 60 * 1000 + 1);

    expect(snapshot.remainingSeconds).toBe(0);
    expect(snapshot.isComplete).toBe(true);
  });

  it("pauses and resumes without losing elapsed time", () => {
    const startedAt = 1_000;
    const pausedAt = startedAt + 5 * 60 * 1000;
    const resumedAt = pausedAt + 30_000;
    const state = startTimer(createInitialPomodoroState(), startedAt);
    const pausedState = pauseTimer(state, pausedAt);
    const resumedState = resumeTimer(pausedState, resumedAt);
    const snapshot = getTimerSnapshot(resumedState, resumedAt + 60_000);

    expect(pausedState.status).toBe("paused");
    expect(pausedState.remainingSeconds).toBe(20 * 60);
    expect(snapshot.remainingSeconds).toBe(19 * 60);
  });

  it("resets the current mode back to its full duration", () => {
    const state = startTimer(createInitialPomodoroState(), 1_000);
    const pausedState = pauseTimer(state, 1_000 + 7 * 60 * 1000);
    const resetState = resetTimer(pausedState);

    expect(resetState.status).toBe("idle");
    expect(resetState.remainingSeconds).toBe(25 * 60);
    expect(resetState.expectedEndAt).toBeNull();
  });

  it("switches modes and resets the visible duration", () => {
    const state = switchTimerMode(createInitialPomodoroState(), "longBreak");

    expect(state.mode).toBe("longBreak");
    expect(state.status).toBe("idle");
    expect(state.remainingSeconds).toBe(15 * 60);
  });

  it("moves from pomodoro to short break, then back to pomodoro", () => {
    const shortBreakState = completeTimer(createInitialPomodoroState());
    const nextPomodoroState = completeTimer(shortBreakState);

    expect(shortBreakState.mode).toBe("shortBreak");
    expect(shortBreakState.completedPomodoros).toBe(1);
    expect(nextPomodoroState.mode).toBe("pomodoro");
    expect(nextPomodoroState.completedPomodoros).toBe(1);
  });

  it("moves to long break after every fourth completed pomodoro", () => {
    let state = createInitialPomodoroState();

    state = completeTimer(state);
    state = completeTimer(state);
    state = completeTimer(state);
    state = completeTimer(state);
    state = completeTimer(state);
    state = completeTimer(state);
    state = completeTimer(state);

    expect(state.mode).toBe("longBreak");
    expect(state.completedPomodoros).toBe(4);
    expect(state.remainingSeconds).toBe(15 * 60);
  });

  it("uses a custom long break interval", () => {
    let state = createInitialPomodoroState();

    state = completeTimer(state, { longBreakInterval: 2 });
    state = completeTimer(state, { longBreakInterval: 2 });
    state = completeTimer(state, { longBreakInterval: 2 });

    expect(state.mode).toBe("longBreak");
    expect(state.completedPomodoros).toBe(2);
  });

  it("auto-starts breaks and pomodoros when enabled", () => {
    const completedPomodoro = completeTimer(createInitialPomodoroState(), {
      autoStartBreaks: true,
      now: 10_000,
    });
    const completedBreak = completeTimer(completedPomodoro, {
      autoStartPomodoros: true,
      now: 20_000,
    });

    expect(completedPomodoro.status).toBe("running");
    expect(completedPomodoro.expectedEndAt).toBe(10_000 + 5 * 60 * 1000);
    expect(completedBreak.status).toBe("running");
    expect(completedBreak.expectedEndAt).toBe(20_000 + 25 * 60 * 1000);
  });

  it("applies new durations to an idle timer", () => {
    const state = applyTimerDurations(
      createInitialPomodoroState(),
      {
        pomodoro: 30 * 60,
        shortBreak: 6 * 60,
        longBreak: 18 * 60,
      },
      1_000,
    );

    expect(state.remainingSeconds).toBe(30 * 60);
    expect(state.durations.shortBreak).toBe(6 * 60);
  });

  it("formats remaining time for display and document title", () => {
    expect(formatTimerTime(0)).toBe("00:00");
    expect(formatTimerTime(9)).toBe("00:09");
    expect(formatTimerTime(18 * 60 + 42)).toBe("18:42");
  });
});
