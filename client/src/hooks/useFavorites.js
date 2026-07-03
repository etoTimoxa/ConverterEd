import { useState, useCallback, useEffect } from 'react';
import { STORAGE_KEYS } from '../constants';

function loadFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.favorites);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function useFavorites() {
  const [favorites, setFavorites] = useState(loadFavorites);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
  }, [favorites]);

  const makeId = (item) =>
    `${item.categoryKey}:${item.fromKey}:${item.toKey}`;

  const isFavorite = useCallback(
    (item) => favorites.some((f) => makeId(f) === makeId(item)),
    [favorites]
  );

  const toggleFavorite = useCallback((item) => {
    const id = makeId(item);
    setFavorites((prev) => {
      const exists = prev.some((f) => makeId(f) === id);
      if (exists) return prev.filter((f) => makeId(f) !== id);
      return [...prev, { ...item, id, addedAt: Date.now() }];
    });
  }, []);

  const removeFavorite = useCallback((id) => {
    setFavorites((prev) => prev.filter((f) => f.id !== id));
  }, []);

  return { favorites, isFavorite, toggleFavorite, removeFavorite };
}
