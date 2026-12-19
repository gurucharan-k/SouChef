import { useEffect, useState } from 'react';

/** Read once on mount. A failed read must never overwrite the original data. */
export function useLocalStorage<T extends object>(key: string, initialValue: T, migrate?: () => T) {
  const [initial] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      const value: T = stored === null ? (migrate ? migrate() : initialValue) : JSON.parse(stored);
      if (!value || typeof value !== 'object' || Array.isArray(value) !== Array.isArray(initialValue)) {
        throw new Error('Invalid saved data');
      }
      return { value, readFailed: false };
    } catch {
      return { value: initialValue, readFailed: true };
    }
  });
  const [value, setValue] = useState(initial.value);
  const [failedValue, setFailedValue] = useState<T | null>(null);

  useEffect(() => {
    if (initial.readFailed) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Report only the failed version, after React has finished this effect.
      queueMicrotask(() => setFailedValue(value));
    }
  }, [key, value, initial.readFailed]);

  return [value, setValue, initial.readFailed || failedValue === value] as const;
}
