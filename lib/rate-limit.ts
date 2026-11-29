type Entry = { count: number; resetAt: number };

const globalRateLimit = globalThis as unknown as { maaliRateLimits?: Map<string, Entry> };
const entries = globalRateLimit.maaliRateLimits ?? new Map<string, Entry>();
globalRateLimit.maaliRateLimits = entries;

export function checkRateLimit(key: string, limit = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const existing = entries.get(key);
  if (!existing || existing.resetAt <= now) {
    entries.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (existing.count >= limit) return false;
  existing.count += 1;
  return true;
}
