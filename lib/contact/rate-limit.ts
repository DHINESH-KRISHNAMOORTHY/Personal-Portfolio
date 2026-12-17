import "server-only";

import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const WINDOW_MS = 60 * 60 * 1_000;
const MAX_REQUESTS = 5;
const inMemoryBuckets = new Map<string, { count: number; resetAt: number }>();

type RateLimitResult = { allowed: boolean; retryAfterSeconds: number };

let upstashLimiter: Ratelimit | undefined;

function getUpstashLimiter(): Ratelimit | null {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;

  upstashLimiter ??= new Ratelimit({
    redis: new Redis({ url, token }),
    limiter: Ratelimit.slidingWindow(MAX_REQUESTS, "1 h"),
    prefix: "jayadev:contact",
  });
  return upstashLimiter;
}

function checkInMemory(ip: string, now = Date.now()): RateLimitResult {
  // Keep the local/test store bounded if many distinct IPs are used.
  if (inMemoryBuckets.size > 10_000) {
    for (const [key, bucket] of inMemoryBuckets) {
      if (bucket.resetAt <= now) inMemoryBuckets.delete(key);
    }
  }

  const current = inMemoryBuckets.get(ip);
  if (!current || current.resetAt <= now) {
    inMemoryBuckets.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true, retryAfterSeconds: 0 };
  }
  if (current.count >= MAX_REQUESTS) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((current.resetAt - now) / 1_000)),
    };
  }
  current.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}

export async function checkContactRateLimit(ip: string): Promise<RateLimitResult> {
  const limiter = getUpstashLimiter();
  if (limiter) {
    const result = await limiter.limit(ip);
    return {
      allowed: result.success,
      retryAfterSeconds: result.success
        ? 0
        : Math.max(1, Math.ceil((result.reset - Date.now()) / 1_000)),
    };
  }

  // Process-local limits are suitable only for local development and tests.
  if (process.env.NODE_ENV === "production") {
    throw new Error("Production rate limiting is not configured");
  }
  return checkInMemory(ip);
}
