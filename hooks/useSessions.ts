"use client";

import { useCallback, useMemo } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import {
  EMPTY_SESSIONS_STATE,
  addPomodoroSession,
  getRecentSessions,
  getTodaySessionStats,
  normalizeSessionsState,
  type SessionInput,
} from "@/lib/sessions";

const SESSIONS_STORAGE_KEY = "tomato-flow.sessions";

export function useSessions() {
  const [storedState, setStoredState, hydrated] = useLocalStorage(
    SESSIONS_STORAGE_KEY,
    EMPTY_SESSIONS_STATE,
  );
  const state = useMemo(
    () => normalizeSessionsState(storedState),
    [storedState],
  );
  const todayStats = useMemo(
    () => getTodaySessionStats(state.sessions),
    [state.sessions],
  );
  const recentSessions = useMemo(
    () => getRecentSessions(state.sessions, 5),
    [state.sessions],
  );

  const recordPomodoroSession = useCallback(
    (input: SessionInput) => {
      const completedAt = new Date().toISOString();

      setStoredState((currentState) =>
        addPomodoroSession(
          normalizeSessionsState(currentState),
          input,
          createSessionId(),
          completedAt,
        ),
      );
    },
    [setStoredState],
  );

  return {
    sessions: state.sessions,
    recentSessions,
    todayStats,
    hydrated,
    recordPomodoroSession,
  };
}

function createSessionId() {
  return globalThis.crypto?.randomUUID?.() ?? `session-${Date.now()}`;
}
