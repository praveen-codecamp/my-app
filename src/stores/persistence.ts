export interface PersistOptions<T> {
  storageKey: string;
  version: number;
  migrate?: (oldState: any) => T | null;
}

export function saveState<T>(key: string, state: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {
    /* ignore */
  }
}

export function loadState<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function clearState(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {}
}
