import { useState, useCallback } from 'react';

interface UseToggleReturn {
  isOn: boolean;
  toggle: () => void;
  setOn: () => void;
  setOff: () => void;
  reset: () => void;
}

/**
 * useToggle — A simple boolean toggle hook.
 *
 * @example
 * const { isOn, toggle } = useToggle(false);
 * return <button onClick={toggle}>{isOn ? 'ON' : 'OFF'}</button>;
 */
export function useToggle(initialValue = false): UseToggleReturn {
  const [isOn, setIsOn] = useState(initialValue);

  const toggle = useCallback(() => setIsOn((v) => !v), []);
  const setOn = useCallback(() => setIsOn(true), []);
  const setOff = useCallback(() => setIsOn(false), []);
  const reset = useCallback(() => setIsOn(initialValue), [initialValue]);

  return { isOn, toggle, setOn, setOff, reset };
}

// ─── useLocalStorage ─────────────────────────────────────────────────────────

/**
 * useLocalStorage — Sync state to localStorage.
 *
 * @example
 * const [name, setName] = useLocalStorage('name', 'Guest');
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      try {
        const valueToStore = value instanceof Function ? value(storedValue) : value;
        setStoredValue(valueToStore);
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      } catch (error) {
        console.error(`Error setting localStorage key "${key}":`, error);
      }
    },
    [key, storedValue],
  );

  return [storedValue, setValue] as const;
}
