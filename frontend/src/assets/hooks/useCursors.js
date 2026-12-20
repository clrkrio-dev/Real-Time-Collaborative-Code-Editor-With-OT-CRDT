import { useMemo } from 'react';
import { useWorkspace } from '../context/workspaceContext.js';
import useTick from './useTick.js';

/** Returns the current position of every remote collaborator in a file. */
export default function useCursors(fileId, animated = true) {
  const { workspace } = useWorkspace();
  const tick = useTick(2400, animated);
  return useMemo(() => {
    const script = workspace.cursorScripts[fileId] || {};
    return Object.entries(script).map(([id, frames], i) => ({
      id,
      user: workspace.users[id],
      ...frames[(tick + i) % frames.length],
    }));
  }, [fileId, tick, workspace]);
}
