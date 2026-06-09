export type TimerMode = "pomodoro" | "shortBreak" | "longBreak";

export type TimerStatus = "idle" | "running" | "paused";

export type TimerDurations = Record<TimerMode, number>;

export type PomodoroTimerState = {
  mode: TimerMode;
  status: TimerStatus;
  durations: TimerDurations;
  remainingSeconds: number;
  expectedEndAt: number | null;
  completedPomodoros: number;
  completedSessions: number;
  lastCompletedMode: TimerMode | null;
};

export type TimerSnapshot = {
  remainingSeconds: number;
  elapsedSeconds: number;
  progress: number;
  isComplete: boolean;
};

export const DEFAULT_TIMER_DURATIONS: TimerDurations = {
  pomodoro: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
};

export const TIMER_MODE_LABELS: Record<TimerMode, string> = {
  pomodoro: "Pomodoro",
  shortBreak: "Short Break",
  longBreak: "Long Break",
};

export function createInitialPomodoroState(
  durations: TimerDurations = DEFAULT_TIMER_DURATIONS,
  mode: TimerMode = "pomodoro",
): PomodoroTimerState {
  return {
    mode,
    status: "idle",
    durations,
    remainingSeconds: durations[mode],
    expectedEndAt: null,
    completedPomodoros: 0,
    completedSessions: 0,
    lastCompletedMode: null,
  };
}

export function getTimerSnapshot(
  state: PomodoroTimerState,
  now: number,
): TimerSnapshot {
  const durationSeconds = state.durations[state.mode];
  const rawRemainingSeconds =
    state.status === "running" && state.expectedEndAt !== null
      ? Math.ceil((state.expectedEndAt - now) / 1000)
      : state.remainingSeconds;
  const remainingSeconds = clamp(rawRemainingSeconds, 0, durationSeconds);
  const elapsedSeconds = durationSeconds - remainingSeconds;
  const progress =
    durationSeconds === 0 ? 1 : clamp(elapsedSeconds / durationSeconds, 0, 1);

  return {
    remainingSeconds,
    elapsedSeconds,
    progress,
    isComplete:
      state.status === "running" &&
      state.expectedEndAt !== null &&
      now >= state.expectedEndAt,
  };
}

export function startTimer(
  state: PomodoroTimerState,
  now: number,
): PomodoroTimerState {
  if (state.status === "running") {
    return state;
  }

  return {
    ...state,
    status: "running",
    expectedEndAt: now + state.remainingSeconds * 1000,
  };
}

export function pauseTimer(
  state: PomodoroTimerState,
  now: number,
): PomodoroTimerState {
  if (state.status !== "running") {
    return state;
  }

  const snapshot = getTimerSnapshot(state, now);

  return {
    ...state,
    status: "paused",
    remainingSeconds: snapshot.remainingSeconds,
    expectedEndAt: null,
  };
}

export function resumeTimer(
  state: PomodoroTimerState,
  now: number,
): PomodoroTimerState {
  if (state.status !== "paused") {
    return state;
  }

  return {
    ...state,
    status: "running",
    expectedEndAt: now + state.remainingSeconds * 1000,
  };
}

export function resetTimer(state: PomodoroTimerState): PomodoroTimerState {
  return {
    ...state,
    status: "idle",
    remainingSeconds: state.durations[state.mode],
    expectedEndAt: null,
  };
}

export function applyTimerDurations(
  state: PomodoroTimerState,
  durations: TimerDurations,
  now: number,
): PomodoroTimerState {
  if (areDurationsEqual(state.durations, durations)) {
    return state;
  }

  if (state.status === "running") {
    const snapshot = getTimerSnapshot(state, now);
    const remainingSeconds = Math.min(
      snapshot.remainingSeconds,
      durations[state.mode],
    );

    return {
      ...state,
      durations,
      remainingSeconds,
      expectedEndAt: now + remainingSeconds * 1000,
    };
  }

  if (state.status === "paused") {
    return {
      ...state,
      durations,
      remainingSeconds: Math.min(
        state.remainingSeconds,
        durations[state.mode],
      ),
    };
  }

  return {
    ...state,
    durations,
    remainingSeconds: durations[state.mode],
  };
}

export function switchTimerMode(
  state: PomodoroTimerState,
  mode: TimerMode,
): PomodoroTimerState {
  return {
    ...state,
    mode,
    status: "idle",
    remainingSeconds: state.durations[mode],
    expectedEndAt: null,
  };
}

export function getNextTimerMode(
  completedPomodoros: number,
  longBreakInterval = 4,
): TimerMode {
  const normalizedInterval = Math.max(1, Math.round(longBreakInterval));

  return completedPomodoros > 0 &&
    completedPomodoros % normalizedInterval === 0
    ? "longBreak"
    : "shortBreak";
}

export type CompleteTimerOptions = {
  longBreakInterval?: number;
  autoStartBreaks?: boolean;
  autoStartPomodoros?: boolean;
  now?: number;
};

export function completeTimer(
  state: PomodoroTimerState,
  options: CompleteTimerOptions = {},
): PomodoroTimerState {
  const completedPomodoros =
    state.mode === "pomodoro"
      ? state.completedPomodoros + 1
      : state.completedPomodoros;
  const nextMode =
    state.mode === "pomodoro"
      ? getNextTimerMode(completedPomodoros, options.longBreakInterval)
      : "pomodoro";
  const remainingSeconds = state.durations[nextMode];
  const shouldAutoStart =
    nextMode === "pomodoro"
      ? Boolean(options.autoStartPomodoros)
      : Boolean(options.autoStartBreaks);

  return {
    ...state,
    mode: nextMode,
    status: shouldAutoStart ? "running" : "idle",
    remainingSeconds,
    expectedEndAt: shouldAutoStart
      ? (options.now ?? 0) + remainingSeconds * 1000
      : null,
    completedPomodoros,
    completedSessions: state.completedSessions + 1,
    lastCompletedMode: state.mode,
  };
}

export function formatTimerTime(seconds: number) {
  const normalizedSeconds = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(normalizedSeconds / 60);
  const remainingSeconds = normalizedSeconds % 60;

  return `${minutes.toString().padStart(2, "0")}:${remainingSeconds
    .toString()
    .padStart(2, "0")}`;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function areDurationsEqual(first: TimerDurations, second: TimerDurations) {
  return (
    first.pomodoro === second.pomodoro &&
    first.shortBreak === second.shortBreak &&
    first.longBreak === second.longBreak
  );
}
