// localStorage can throw (private windows, blocked storage), so every access is wrapped.
export function safeGet(key, store = 'local') {
  try {
    return (store === 'session' ? sessionStorage : localStorage).getItem(key);
  } catch {
    return null;
  }
}

export function safeSet(key, value, store = 'local') {
  try {
    (store === 'session' ? sessionStorage : localStorage).setItem(key, value);
  } catch {
    /* ignore */
  }
}

export function safeRemove(key) {
  try {
    localStorage.removeItem(key);
    sessionStorage.removeItem(key);
  } catch {
    /* ignore */
  }
}
