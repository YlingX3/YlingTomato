import { describe, expect, it } from "vitest";
import {
  DEFAULT_SETTINGS,
  minutesToSeconds,
  normalizeSettings,
  secondsToMinutes,
} from "@/lib/settings";

describe("settings logic", () => {
  it("uses default settings for missing values", () => {
    expect(normalizeSettings({})).toEqual(DEFAULT_SETTINGS);
    expect(normalizeSettings({}).language).toBe("zh");
  });

  it("rejects zero and negative durations", () => {
    const settings = normalizeSettings({
      durations: {
        pomodoro: 0,
        shortBreak: -5,
        longBreak: 60,
      },
      longBreakInterval: -1,
    });

    expect(settings.durations.pomodoro).toBe(DEFAULT_SETTINGS.durations.pomodoro);
    expect(settings.durations.shortBreak).toBe(
      DEFAULT_SETTINGS.durations.shortBreak,
    );
    expect(settings.durations.longBreak).toBe(60);
    expect(settings.longBreakInterval).toBe(DEFAULT_SETTINGS.longBreakInterval);
  });

  it("converts between minutes and seconds with positive integer output", () => {
    expect(minutesToSeconds(25)).toBe(1500);
    expect(minutesToSeconds(0)).toBe(60);
    expect(secondsToMinutes(300)).toBe(5);
  });

  it("keeps supported language settings and falls back to Chinese", () => {
    expect(normalizeSettings({ language: "en" }).language).toBe("en");
    expect(normalizeSettings({ language: "fr" as never }).language).toBe("zh");
  });
});
