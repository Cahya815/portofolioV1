const WINDOW_MS = 60_000;
const MAX_WRITES_PER_WINDOW = 3;

const recentHits = new Map<string, number[]>();

/**
 * Per-instance sliding window rate limit to block burst spam on POST /api/guestbook.
 */
export function isRateLimited(key: string, now = Date.now()): boolean {
  const active = (recentHits.get(key) || []).filter((ts) => now - ts < WINDOW_MS);
  if (active.length >= MAX_WRITES_PER_WINDOW) {
    recentHits.set(key, active);
    return true;
  }
  active.push(now);
  recentHits.set(key, active);
  return false;
}
