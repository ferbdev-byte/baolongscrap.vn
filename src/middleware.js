import { NextResponse } from 'next/server';

// Simple in-memory rate limiter
const rateLimit = new Map();

// Rate limit configuration
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 10; // max requests per window
const CONTACT_FORM_MAX_REQUESTS = 3; // stricter for contact form
const SERVICE_MAX_REQUESTS = 120; // server-to-server notification calls

/**
 * Middleware: rate limiting for the API routes
 * @param {Request} request
 * @returns {NextResponse}
 */
export async function middleware(request) {
  const { pathname } = request.nextUrl;

  // Apply rate limiting only to API routes
  if (pathname.startsWith('/api/')) {
    const ip = getClientIP(request);
    const now = Date.now();

    // Get rate limit config based on endpoint
    const limit =
      pathname === '/api/contact'
        ? CONTACT_FORM_MAX_REQUESTS
        : pathname.startsWith('/api/notifications')
          ? SERVICE_MAX_REQUESTS
          : MAX_REQUESTS_PER_WINDOW;

    // Get user's request history
    const userKey = `${ip}:${pathname}`;
    const userRequests = rateLimit.get(userKey) || [];

    // Filter out expired requests
    const recentRequests = userRequests.filter(timestamp => now - timestamp < RATE_LIMIT_WINDOW_MS);

    // Check if rate limit exceeded
    if (recentRequests.length >= limit) {
      console.warn(`Rate limit exceeded for IP: ${ip} on ${pathname}`);

      return new NextResponse(
        JSON.stringify({
          error: 'Too Many Requests',
          message: 'Bạn đã gửi quá nhiều yêu cầu. Vui lòng thử lại sau.',
          retryAfter: Math.ceil(RATE_LIMIT_WINDOW_MS / 1000),
        }),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json',
            'Retry-After': String(Math.ceil(RATE_LIMIT_WINDOW_MS / 1000)),
            'X-RateLimit-Limit': String(limit),
            'X-RateLimit-Remaining': '0',
            'X-RateLimit-Reset': String(Math.ceil((now + RATE_LIMIT_WINDOW_MS) / 1000)),
          },
        }
      );
    }

    // Add current request timestamp
    recentRequests.push(now);
    rateLimit.set(userKey, recentRequests);

    // Add rate limit headers to response
    const response = NextResponse.next();
    response.headers.set('X-RateLimit-Limit', String(limit));
    response.headers.set('X-RateLimit-Remaining', String(limit - recentRequests.length));
    response.headers.set(
      'X-RateLimit-Reset',
      String(Math.ceil((now + RATE_LIMIT_WINDOW_MS) / 1000))
    );

    return response;
  }

  // Add security headers to all responses
  const response = NextResponse.next();

  // Additional security headers (complement next.config.js headers)
  response.headers.set('X-Powered-By', 'Bao Long Scrap');

  return response;
}

/**
 * Get client IP address from request
 * @param {Request} request
 * @returns {string}
 */
function getClientIP(request) {
  // Try to get real IP from various headers
  const forwarded = request.headers.get('x-forwarded-for');
  const realIp = request.headers.get('x-real-ip');
  const cfConnectingIp = request.headers.get('cf-connecting-ip'); // Cloudflare

  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }

  if (realIp) {
    return realIp.trim();
  }

  if (cfConnectingIp) {
    return cfConnectingIp.trim();
  }

  // Fallback to request.ip or unknown
  return request.ip || 'unknown';
}

// Cleanup old entries periodically (every 5 minutes)
setInterval(
  () => {
    const now = Date.now();
    const keysToDelete = [];

    for (const [key, timestamps] of rateLimit.entries()) {
      const recentRequests = timestamps.filter(timestamp => now - timestamp < RATE_LIMIT_WINDOW_MS);

      if (recentRequests.length === 0) {
        keysToDelete.push(key);
      } else {
        rateLimit.set(key, recentRequests);
      }
    }

    keysToDelete.forEach(key => rateLimit.delete(key));
  },
  5 * 60 * 1000
);

export const config = {
  matcher: ['/api/:path*', '/admin/:path*', '/((?!_next/static|_next/image|favicon.ico).*)'],
};
