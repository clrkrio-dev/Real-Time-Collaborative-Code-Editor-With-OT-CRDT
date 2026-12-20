import { useMemo } from 'react';
import { CURSOR_SCRIPTS } from '../data/files.js';
import { USERS } from '../data/users.js';
import useTick from './useTick.js';

/** Returns the current position of every remote collaborator in a file. */
export default function useCursors(fileId, animated = true) {
  const tick = useTick(2400, animated);
  return useMemo(() => {
    const script = CURSOR_SCRIPTS[fileId] || {};
    return Object.entries(script).map(([id, frames], i) => ({
      id,
      user: USERS[id],
      ...frames[(tick + i) % frames.length],
    }));
  }, [fileId, tick]);
}
