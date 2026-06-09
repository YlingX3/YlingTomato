"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  DEFAULT_TIMER_DURATIONS,
  TIMER_MODE_LABELS,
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
  type PomodoroTimerState,
  type TimerDurations,
  type TimerMode,
} from "@/lib/pomodoro-timer";

const TICK_INTERVAL_MS = 250;

export type CompletedSessionEvent = {
  completedMode: TimerMode;
  nextMode: TimerMode;
  completedPomodoros: number;
};

type UsePomodoroTimerOptions = {
  durations?: TimerDurations;
  longBreakInterval?: number;
  autoStartBreaks?: boolean;
  autoStartPomodoros?: boolean;
  modeLabels?: Record<TimerMode, string>;
  onPomodoroComplete?: () => void;
  onSessionComplete?: (event: CompletedSessionEvent) => void;
};

export function usePomodoroTimer(options: UsePomodoroTimerOptions = {}) {
  const durations = options.durations ?? DEFAULT_TIMER_DURATIONS;
  const modeLabels = options.modeLabels ?? TIMER_MODE_LABELS;
  const timerOptionsRef = useRef(options);
  const onPomodoroCompleteRef = useRef(options.onPomodoroComplete);
  const onSessionCompleteRef = useRef(options.onSessionComplete);
  const previousCompletedSessionsRef = useRef(0);
  const [state, setState] = useState<PomodoroTimerState>(() =>
    createInitialPomodoroState(durations),
  );
  const [now, setNow] = useState(() => Date.now());

  const snapshot = useMemo(
    () => getTimerSnapshot(state, now),
    [now, state],
  );

  useEffect(() => {
    timerOptionsRef.current = options;
    onPomodoroCompleteRef.current = options.onPomodoroComplete;
    onSessionCompleteRef.current = options.onSessionComplete;
  }, [options]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setState((currentState) =>
        applyTimerDurations(currentState, durations, Date.now()),
      );
      setNow(Date.now());
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [durations]);

  useEffect(() => {
    if (state.status !== "running") {
      return;
    }

    const intervalId = window.setInterval(() => {
      const tickedAt = Date.now();

      setState((currentState) => {
        const currentSnapshot = getTimerSnapshot(currentState, tickedAt);

        if (!currentSnapshot.isComplete) {
          return currentState;
        }

        return completeTimer(currentState, {
          longBreakInterval: timerOptionsRef.current.longBreakInterval,
          autoStartBreaks: timerOptionsRef.current.autoStartBreaks,
          autoStartPomodoros: timerOptionsRef.current.autoStartPomodoros,
          now: tickedAt,
        });
      });
      setNow(tickedAt);
    }, TICK_INTERVAL_MS);

    return () => window.clearInterval(intervalId);
  }, [state.status]);

  useEffect(() => {
    document.title = `${formatTimerTime(snapshot.remainingSeconds)} · ${
      modeLabels[state.mode]
    } · Tomato Flow`;
  }, [modeLabels, snapshot.remainingSeconds, state.mode]);

  useEffect(() => {
    return () => {
      document.title = "Tomato Flow";
    };
  }, []);

  useEffect(() => {
    if (
      state.completedSessions > previousCompletedSessionsRef.current &&
      state.lastCompletedMode
    ) {
      onSessionCompleteRef.current?.({
        completedMode: state.lastCompletedMode,
        nextMode: state.mode,
        completedPomodoros: state.completedPomodoros,
      });
    }

    if (
      state.completedPomodoros > 0 &&
      state.lastCompletedMode === "pomodoro" &&
      state.completedSessions > previousCompletedSessionsRef.current
    ) {
      onPomodoroCompleteRef.current?.();
    }

    previousCompletedSessionsRef.current = state.completedSessions;
  }, [
    state.completedPomodoros,
    state.completedSessions,
    state.lastCompletedMode,
    state.mode,
  ]);

  const start = useCallback(() => {
    const startedAt = Date.now();
    setState((currentState) => startTimer(currentState, startedAt));
    setNow(startedAt);
  }, []);

  const pause = useCallback(() => {
    const pausedAt = Date.now();
    setState((currentState) => pauseTimer(currentState, pausedAt));
    setNow(pausedAt);
  }, []);

  const resume = useCallback(() => {
    const resumedAt = Date.now();
    setState((currentState) => resumeTimer(currentState, resumedAt));
    setNow(resumedAt);
  }, []);

  const reset = useCallback(() => {
    setState((currentState) => resetTimer(currentState));
    setNow(Date.now());
  }, []);

  const switchMode = useCallback((mode: TimerMode) => {
    setState((currentState) => switchTimerMode(currentState, mode));
    setNow(Date.now());
  }, []);

  return {
    mode: state.mode,
    modeLabel: modeLabels[state.mode],
    status: state.status,
    durations: state.durations,
    remainingSeconds: snapshot.remainingSeconds,
    elapsedSeconds: snapshot.elapsedSeconds,
    progress: snapshot.progress,
    formattedTime: formatTimerTime(snapshot.remainingSeconds),
    completedPomodoros: state.completedPomodoros,
    start,
    pause,
    resume,
    reset,
    switchMode,
  };
}
