import { createContext, useContext } from 'react';
import { useWorkspace } from './workspaceContext.js';

const LiveMetricsContext = createContext(null);

/** Workspace metrics shared by the status bar, dashboard and session panel. */
export function LiveMetricsProvider({ children }) {
  const { workspace } = useWorkspace();

  return <LiveMetricsContext.Provider value={workspace.metrics}>{children}</LiveMetricsContext.Provider>;
}

export const useLiveMetrics = () => useContext(LiveMetricsContext);
