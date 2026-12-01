const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const MAX_TRACKED_ADDRESSES = 10_000;

const requestsByAddress = new Map<string, { count: number; resetAt: number }>();

export function checkEnquiryRateLimit(
  address: string,
  now = Date.now(),
): { allowed: true } | { allowed: false; retryAfterSeconds: number } {
  if (requestsByAddress.size >= MAX_TRACKED_ADDRESSES) {
    for (const [key, request] of requestsByAddress) {
      if (request.resetAt <= now) requestsByAddress.delete(key);
    }
  }

  const current = requestsByAddress.get(address);
  if (!current || current.resetAt <= now) {
    requestsByAddress.set(address, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true };
  }

  if (current.count >= MAX_REQUESTS) {
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil((current.resetAt - now) / 1000),
    };
  }

  current.count += 1;
  return { allowed: true };
}
