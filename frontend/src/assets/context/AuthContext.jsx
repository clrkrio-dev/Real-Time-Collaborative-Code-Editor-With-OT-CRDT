import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { safeGet, safeRemove, safeSet } from '../lib/storage.js';

const KEY = 'collab.session';
const DEMO_ACCOUNT = { email: 'demo@collabcode.dev', name: 'Demo User' };
const AuthContext = createContext(null);

function readSession() {
  const raw = safeGet(KEY) || safeGet(KEY, 'session');
  try {
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/**
 * Demo-only auth. Replace this with a real auth API when one is available.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(readSession);

  const start = useCallback((u, remember) => {
    safeSet(KEY, JSON.stringify(u), remember ? 'local' : 'session');
    setUser(u);
  }, []);

  const login = useCallback(
    async ({ email, password, remember }) => {
      if (!/^\S+@\S+\.\S+$/.test(email)) throw new Error('Enter a valid email address.');
      if (email.trim().toLowerCase() !== DEMO_ACCOUNT.email) {
        throw new Error('This build only supports the demo account.');
      }
      if (password.length < 6) throw new Error('Password must be at least 6 characters.');
      start(DEMO_ACCOUNT, remember);
    },
    [start]
  );

  const loginDemo = useCallback(() => start(DEMO_ACCOUNT, false), [start]);

  const logout = useCallback(() => {
    safeRemove(KEY);
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, login, loginDemo, logout }), [user, login, loginDemo, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
