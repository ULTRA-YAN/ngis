// In-memory rate limiter. For production, swap to Redis (Upstash).
const store = new Map<string, { count: number; resetAt: number }>();

const ONE_HOUR = 60 * 60 * 1000;

export function checkRateLimit(
  key: string,
  maxPerHour: number
): { allowed: boolean; remaining: number; resetAt: number } {
  const now = Date.now();
  const entry = store.get(key);

  if (!entry || now > entry.resetAt) {
    const resetAt = now + ONE_HOUR;
    store.set(key, { count: 1, resetAt });
    return { allowed: true, remaining: maxPerHour - 1, resetAt };
  }

  if (entry.count >= maxPerHour) {
    return { allowed: false, remaining: 0, resetAt: entry.resetAt };
  }

  entry.count++;
  return { allowed: true, remaining: maxPerHour - entry.count, resetAt: entry.resetAt };
}
