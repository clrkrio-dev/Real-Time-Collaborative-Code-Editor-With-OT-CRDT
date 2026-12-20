import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { safeGet, safeRemove, safeSet } from '../lib/storage.js';

const KEY = 'collab.session';
const AuthContext = createContext(null);

function readSession() {
  const raw = safeGet(KEY) || safeGet(KEY, 'session');
  try {
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function nameFromEmail(email) {
  return email
    .split('@')[0]
    .replace(/[._-]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

/**
 * Mock auth. Swap `login` for a real API call; the rest of the app only reads `user`.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(readSession);

  const start = useCallback((u, remember) => {
    safeSet(KEY, JSON.stringify(u), remember ? 'local' : 'session');
    setUser(u);
  }, []);

  const login = useCallback(
    async ({ email, password, remember }) => {
      await new Promise((r) => setTimeout(r, 900));
      if (!/^\S+@\S+\.\S+$/.test(email)) throw new Error('Enter a valid email address.');
      if (password.length < 6) throw new Error('Password must be at least 6 characters.');
      start({ email, name: nameFromEmail(email) }, remember);
    },
    [start]
  );

  const loginDemo = useCallback(() => start({ email: 'demo@collabcode.dev', name: 'Demo User' }, false), [start]);

  const logout = useCallback(() => {
    safeRemove(KEY);
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, login, loginDemo, logout }), [user, login, loginDemo, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
