export interface SafeStorage {
  get(key: string): string | null;
  set(key: string, value: string): boolean;
  remove(key: string): boolean;
}

function createSafeStorage(getStorage: () => Storage | undefined): SafeStorage {
  return {
    get(key: string): string | null {
      try {
        return getStorage()?.getItem(key) ?? null;
      } catch {
        return null;
      }
    },
    set(key: string, value: string): boolean {
      try {
        getStorage()?.setItem(key, value);
        return true;
      } catch {
        return false;
      }
    },
    remove(key: string): boolean {
      try {
        getStorage()?.removeItem(key);
        return true;
      } catch {
        return false;
      }
    },
  };
}

export const safeLocalStorage = createSafeStorage(() =>
  typeof window !== "undefined" ? window.localStorage : undefined,
);

export const safeSessionStorage = createSafeStorage(() =>
  typeof window !== "undefined" ? window.sessionStorage : undefined,
);