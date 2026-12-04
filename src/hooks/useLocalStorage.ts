import { useEffect, useState } from 'react';

/** Persist state in localStorage with safe JSON serialization and fallback. */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const stored = window.localStorage.getItem(key);
      if (stored !== null) {
        return JSON.parse(stored) as T;
      }
    } catch {
      // Ignore storage read errors and use initialValue
    }
    return initialValue;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage write errors (e.g. private mode quota)
    }
  }, [key, value]);

  return [value, setValue] as const;
}
