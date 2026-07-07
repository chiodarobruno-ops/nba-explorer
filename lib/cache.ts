// Simple in-memory cache behind an interface, so it can be swapped for
// Redis or another store later without touching the routes that use it.

type CacheEntry<T> = { value: T; expiresAt: number };

export interface CacheStore {
  get<T>(key: string): T | undefined;
  set<T>(key: string, value: T, ttlMs: number): void;
}

class InMemoryCache implements CacheStore {
  private store = new Map<string, CacheEntry<unknown>>();

  get<T>(key: string): T | undefined {
    const entry = this.store.get(key);
    if (!entry) return undefined;
    if (Date.now() > entry.expiresAt) {
      this.store.delete(key);
      return undefined;
    }
    return entry.value as T;
  }

  set<T>(key: string, value: T, ttlMs: number): void {
    this.store.set(key, { value, expiresAt: Date.now() + ttlMs });
  }
}

// A module-level singleton so it persists across requests within the same
// server process (Next.js dev/start keeps this alive between requests).
export const cache: CacheStore = new InMemoryCache();

export const DEFAULT_TTL_MS = 8 * 60 * 1000; // 8 minutes
