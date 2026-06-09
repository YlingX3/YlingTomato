import {
  DEFAULT_TIMER_DURATIONS,
  type TimerDurations,
} from "@/lib/pomodoro-timer";
import { normalizeLanguage, type Language } from "@/lib/i18n";

export type AppSettings = {
  durations: TimerDurations;
  longBreakInterval: number;
  autoStartBreaks: boolean;
  autoStartPomodoros: boolean;
  soundEnabled: boolean;
  notificationsEnabled: boolean;
  language: Language;
};

type StoredSettings = Partial<
  Omit<AppSettings, "durations"> & {
    durations: Partial<TimerDurations>;
  }
>;

export const DEFAULT_SETTINGS: AppSettings = {
  durations: DEFAULT_TIMER_DURATIONS,
  longBreakInterval: 4,
  autoStartBreaks: false,
  autoStartPomodoros: false,
  soundEnabled: true,
  notificationsEnabled: false,
  language: "zh",
};

export function normalizeSettings(settings: StoredSettings): AppSettings {
  return {
    durations: {
      pomodoro: normalizeDurationSeconds(settings.durations?.pomodoro, "pomodoro"),
      shortBreak: normalizeDurationSeconds(
        settings.durations?.shortBreak,
        "shortBreak",
      ),
      longBreak: normalizeDurationSeconds(
        settings.durations?.longBreak,
        "longBreak",
      ),
    },
    longBreakInterval: normalizePositiveInteger(
      settings.longBreakInterval,
      DEFAULT_SETTINGS.longBreakInterval,
    ),
    autoStartBreaks: settings.autoStartBreaks ?? DEFAULT_SETTINGS.autoStartBreaks,
    autoStartPomodoros:
      settings.autoStartPomodoros ?? DEFAULT_SETTINGS.autoStartPomodoros,
    soundEnabled: settings.soundEnabled ?? DEFAULT_SETTINGS.soundEnabled,
    notificationsEnabled:
      settings.notificationsEnabled ?? DEFAULT_SETTINGS.notificationsEnabled,
    language: normalizeLanguage(settings.language),
  };
}

export function minutesToSeconds(minutes: number) {
  return normalizePositiveInteger(minutes, 1) * 60;
}

export function secondsToMinutes(seconds: number) {
  return Math.max(1, Math.round(seconds / 60));
}

function normalizeDurationSeconds(
  seconds: number | undefined,
  mode: keyof TimerDurations,
) {
  return normalizePositiveInteger(seconds, DEFAULT_TIMER_DURATIONS[mode]);
}

function normalizePositiveInteger(value: number | undefined, fallback: number) {
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) {
    return fallback;
  }

  return Math.max(1, Math.round(value));
}
