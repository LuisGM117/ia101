// localStorage can throw (privacy modes, disabled storage, quota) and can hold corrupted data.
// These helpers never throw, so a bad value can't crash the app.

export function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStorage(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore: progress just won't persist.
  }
}

export function readJSON<T>(key: string, isValid: (value: unknown) => value is T, fallback: T): T {
  const raw = readStorage(key);
  if (raw === null) return fallback;
  try {
    const parsed: unknown = JSON.parse(raw);
    return isValid(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}
