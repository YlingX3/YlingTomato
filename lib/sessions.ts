import { formatTimerTime } from "@/lib/pomodoro-timer";

export type Session = {
  id: string;
  taskId: string | null;
  taskTitleSnapshot: string;
  durationSeconds: number;
  completedAt: string;
};

export type SessionsState = {
  sessions: Session[];
};

export type SessionInput = {
  taskId: string | null;
  taskTitleSnapshot: string;
  durationSeconds: number;
};

export type TodaySessionStats = {
  completedPomodoros: number;
  focusSeconds: number;
};

export const EMPTY_SESSIONS_STATE: SessionsState = {
  sessions: [],
};

export function createPomodoroSession(
  input: SessionInput,
  id: string,
  completedAt: string,
): Session {
  return {
    id,
    taskId: input.taskId,
    taskTitleSnapshot: normalizeTaskTitleSnapshot(input.taskTitleSnapshot),
    durationSeconds: normalizeDurationSeconds(input.durationSeconds),
    completedAt,
  };
}

export function addPomodoroSession(
  state: SessionsState,
  input: SessionInput,
  id: string,
  completedAt: string,
): SessionsState {
  return {
    sessions: [createPomodoroSession(input, id, completedAt), ...state.sessions],
  };
}

export function getTodaySessionStats(
  sessions: Session[],
  now: Date = new Date(),
): TodaySessionStats {
  const todayKey = getLocalDateKey(now);
  const todaysSessions = sessions.filter(
    (session) => getLocalDateKey(new Date(session.completedAt)) === todayKey,
  );

  return {
    completedPomodoros: todaysSessions.length,
    focusSeconds: todaysSessions.reduce(
      (total, session) => total + session.durationSeconds,
      0,
    ),
  };
}

export function getRecentSessions(sessions: Session[], limit = 5) {
  return [...sessions]
    .sort(
      (first, second) =>
        new Date(second.completedAt).getTime() -
        new Date(first.completedAt).getTime(),
    )
    .slice(0, limit);
}

export function formatFocusDuration(totalSeconds: number) {
  const normalizedSeconds = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(normalizedSeconds / 3600);
  const minutes = Math.floor((normalizedSeconds % 3600) / 60);

  if (hours > 0 && minutes > 0) {
    return `${hours}h ${minutes}m`;
  }

  if (hours > 0) {
    return `${hours}h`;
  }

  return `${minutes}m`;
}

export function formatSessionDuration(seconds: number) {
  return formatTimerTime(seconds);
}

export function formatSessionCompletedAt(completedAt: string) {
  return new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(completedAt));
}

export function normalizeSessionsState(state: SessionsState): SessionsState {
  if (!Array.isArray(state.sessions)) {
    return EMPTY_SESSIONS_STATE;
  }

  return {
    sessions: state.sessions.filter(isValidSession).map((session) => ({
      ...session,
      taskTitleSnapshot: normalizeTaskTitleSnapshot(session.taskTitleSnapshot),
      durationSeconds: normalizeDurationSeconds(session.durationSeconds),
    })),
  };
}

function getLocalDateKey(date: Date) {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function isValidSession(session: Session) {
  return (
    typeof session.id === "string" &&
    typeof session.taskTitleSnapshot === "string" &&
    typeof session.durationSeconds === "number" &&
    typeof session.completedAt === "string"
  );
}

function normalizeTaskTitleSnapshot(taskTitleSnapshot: string) {
  const title = taskTitleSnapshot.trim();

  return title || "Untitled focus";
}

function normalizeDurationSeconds(durationSeconds: number) {
  if (!Number.isFinite(durationSeconds) || durationSeconds <= 0) {
    return 60;
  }

  return Math.round(durationSeconds);
}
