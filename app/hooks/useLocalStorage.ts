"use client";

import { useState, useCallback, useRef, useSyncExternalStore } from "react";

function getStorageValue<T>(key: string, initialValue: T): T {
  if (typeof window === "undefined") {
    return initialValue;
  }
  try {
    const item = window.localStorage.getItem(key);
    return item ? (JSON.parse(item) as T) : initialValue;
  } catch (error) {
    console.error(`Error reading localStorage key "${key}":`, error);
    return initialValue;
  }
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getServerSnapshot() {
  return true;
}

function getClientSnapshot() {
  return true;
}

export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((prev: T) => T)) => void] {
  // Use useSyncExternalStore to ensure hydration safety
  useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  const [storedValue, setStoredValue] = useState<T>(() =>
    getStorageValue(key, initialValue)
  );

  // Keep a ref to the last successfully persisted value
  const lastPersistedRef = useRef<T>(storedValue);

  const setValue = useCallback(
    (value: T | ((prev: T) => T)) => {
      setStoredValue((prev) => {
        const valueToStore = value instanceof Function ? value(prev) : value;
        try {
          window.localStorage.setItem(key, JSON.stringify(valueToStore));
          lastPersistedRef.current = valueToStore;
          return valueToStore;
        } catch (error) {
          // On QuotaExceededError or other write failures, revert to the
          // last successfully persisted value so React state stays in sync
          // with what localStorage actually holds.
          console.error(
            `Error writing localStorage key "${key}". State reverted to last persisted value.`,
            error
          );
          return lastPersistedRef.current;
        }
      });
    },
    [key]
  );

  return [storedValue, setValue];
}
