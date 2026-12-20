import { useEffect, useState } from 'react';
import { safeGet, safeSet } from '../lib/storage.js';

export default function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    const raw = safeGet(key);
    if (raw == null) return initial;
    try {
      return { ...initial, ...JSON.parse(raw) };
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    safeSet(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}
