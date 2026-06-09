"use client";

import { useCallback, useEffect, useState } from "react";

type StoredValue<T> = {
  value: T;
  hydrated: boolean;
};

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<StoredValue<T>>({
    value: initialValue,
    hydrated: false,
  });

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      try {
        const item = window.localStorage.getItem(key);
        setStoredValue({
          value: item ? (JSON.parse(item) as T) : initialValue,
          hydrated: true,
        });
      } catch {
        setStoredValue({ value: initialValue, hydrated: true });
      }
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [initialValue, key]);

  useEffect(() => {
    if (!storedValue.hydrated) {
      return;
    }

    window.localStorage.setItem(key, JSON.stringify(storedValue.value));
  }, [key, storedValue]);

  const setValue = useCallback(
    (value: T | ((currentValue: T) => T)) => {
      setStoredValue((currentStoredValue) => {
        const nextValue =
          value instanceof Function ? value(currentStoredValue.value) : value;

        return {
          value: nextValue,
          hydrated: currentStoredValue.hydrated,
        };
      });
    },
    [],
  );

  return [storedValue.value, setValue, storedValue.hydrated] as const;
}
