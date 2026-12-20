import { createContext, useContext, useMemo } from 'react';
import useTick from '../hooks/useTick.js';
import { useSettings } from './SettingsContext.jsx';

const LiveMetricsContext = createContext(null);

/** Simulated live numbers shared by the status bar, dashboard and session panel. */
export function LiveMetricsProvider({ children }) {
  const { settings } = useSettings();
  const tick = useTick(2400, settings.animations);

  const value = useMemo(
    () => ({
      tick,
      latency: 16 + [2, 0, 3, 1][tick % 4],
      ops: 38 + [4, 9, 2, 7][tick % 4],
      merged: 3 + Math.floor(tick / 4),
    }),
    [tick]
  );

  return <LiveMetricsContext.Provider value={value}>{children}</LiveMetricsContext.Provider>;
}

export const useLiveMetrics = () => useContext(LiveMetricsContext);
