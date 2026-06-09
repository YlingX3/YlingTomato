"use client";

import { useCallback, useMemo } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import {
  DEFAULT_SETTINGS,
  normalizeSettings,
  type AppSettings,
} from "@/lib/settings";

const SETTINGS_STORAGE_KEY = "tomato-flow.settings";

export function useSettings() {
  const [storedSettings, setStoredSettings, hydrated] = useLocalStorage(
    SETTINGS_STORAGE_KEY,
    DEFAULT_SETTINGS,
  );
  const settings = useMemo(
    () => normalizeSettings(storedSettings),
    [storedSettings],
  );

  const updateSettings = useCallback(
    (nextSettings: AppSettings) => {
      setStoredSettings(normalizeSettings(nextSettings));
    },
    [setStoredSettings],
  );

  return {
    settings,
    hydrated,
    updateSettings,
  };
}
