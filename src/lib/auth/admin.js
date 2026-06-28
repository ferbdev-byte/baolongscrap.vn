import { NextResponse } from 'next/server';
import { createClient } from '@/src/lib/supabase/server';

/**
 * Higher-Order Function (HOC) to protect Next.js API Routes.
 * Checks for either a valid x-admin-api-key OR a valid Supabase Auth session.
 *
 * @param {Function} handler - The Next.js route handler function (e.g. GET, POST)
 * @returns {Function} Wrapped route handler
 */
export function withAdminAuth(handler) {
  return async (request, context) => {
    try {
      let isAuthorized = false;

      // 1. Check for Server-to-Server API Key (cron jobs, external services)
      const apiKey = request.headers.get('x-admin-api-key');
      if (apiKey === process.env.ADMIN_API_KEY && apiKey) {
        isAuthorized = true;
      }

      // 2. Check for User Session Cookie (Admin Dashboard browser fetch)
      if (!isAuthorized) {
        try {
          const supabase = createClient();
          if (supabase) {
            const {
              data: { session },
            } = await supabase.auth.getSession();
            if (session?.user) {
              isAuthorized = true;
            }
          }
        } catch (sessionError) {
          console.error('Session verification failed:', sessionError);
        }
      }

      // If neither is valid, deny access
      if (!isAuthorized) {
        return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
      }

      // Pass control to the original handler
      return await handler(request, context);
    } catch (error) {
      console.error('Admin Auth Wrapper Error:', error);
      return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
    }
  };
}

/**
 * Utility function to directly check admin authorization inside API routes.
 * Returns an error Response if unauthorized, or null if authorized.
 */
export async function requireAdmin() {
  try {
    let isAuthorized = false;

    // Check for Server-to-Server API Key (cron jobs, external services)
    // In App Router, we can't easily get headers() inside a nested function without passing request,
    // so we'll just check session for now.

    // Check for User Session Cookie
    const supabase = createClient();
    if (supabase) {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session?.user) {
        isAuthorized = true;
      }
    }

    if (!isAuthorized) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    return null; // No error means authorized
  } catch (error) {
    console.error('requireAdmin verification failed:', error);
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
  }
}
