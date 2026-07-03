import { useState, useCallback, useEffect } from 'react';
import { STORAGE_KEYS, MAX_HISTORY } from '../constants';

function loadHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.history);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function useHistory() {
  const [history, setHistory] = useState(loadHistory);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(history));
  }, [history]);

  const addToHistory = useCallback((entry) => {
    if (entry.value === null || entry.value === undefined) return;
    setHistory((prev) => {
      const newEntry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        timestamp: Date.now(),
        ...entry,
      };
      const filtered = prev.filter(
        (h) =>
          !(
            h.categoryKey === entry.categoryKey &&
            h.fromKey === entry.fromKey &&
            h.toKey === entry.toKey &&
            h.value === entry.value
          )
      );
      return [newEntry, ...filtered].slice(0, MAX_HISTORY);
    });
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  return { history, addToHistory, clearHistory };
}
