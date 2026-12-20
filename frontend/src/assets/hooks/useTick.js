import { useEffect, useState } from 'react';
import useReducedMotion from './useReducedMotion.js';

/** Counts up every `ms`. Stays at 0 when disabled or when the OS asks for reduced motion. */
export default function useTick(ms = 2400, enabled = true) {
  const reduced = useReducedMotion();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!enabled || reduced) return undefined;
    const id = setInterval(() => setTick((t) => t + 1), ms);
    return () => clearInterval(id);
  }, [ms, enabled, reduced]);

  return tick;
}
