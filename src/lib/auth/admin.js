import { NextResponse } from 'next/server';
import { createClient } from '@/src/lib/supabase/server';

/**
 * Higher-Order Function (HOC) to protect Next.js API Routes.
 * Checks for either a valid x-admin-api-key OR a valid Supabase Auth session with the required role.
 *
 * @param {Function} handler - The Next.js route handler function (e.g. GET, POST)
 * @param {Array<string>} allowedRoles - Array of allowed roles, e.g., ['admin'], ['admin', 'employee']. Defaults to ['admin'].
 * @returns {Function} Wrapped route handler
 */
export function withRoleAuth(handler, allowedRoles = ['admin']) {
  return async (request, context) => {
    try {
      let isAuthorized = false;
      let userRole = null;

      // 1. Check for Server-to-Server API Key (cron jobs, external services)
      const apiKey = request.headers.get('x-admin-api-key');
      if (apiKey === process.env.ADMIN_API_KEY && apiKey) {
        isAuthorized = true;
        userRole = 'admin'; // API key is considered admin
      }

      // 2. Check for User Session Cookie
      if (!isAuthorized) {
        try {
          const supabase = createClient();
          if (supabase) {
            const {
              data: { session },
            } = await supabase.auth.getSession();
            if (session?.user) {
              // Fetch user role from user_roles table
              const { data: roleData, error: roleError } = await supabase
                .from('user_roles')
                .select('role')
                .eq('user_id', session.user.id)
                .single();

              if (roleData && !roleError) {
                userRole = roleData.role;
              } else if (session.user.email === 'admin@baolongscrap.vn') {
                userRole = 'admin';
              }
              
              if (allowedRoles.includes(userRole)) {
                isAuthorized = true;
              }
            }
          }
        } catch (sessionError) {
          console.error('Session verification failed:', sessionError);
        }
      }

      // If not valid, deny access
      if (!isAuthorized) {
        return NextResponse.json(
          { success: false, error: 'Unauthorized or insufficient permissions' },
          { status: 403 }
        );
      }

      // Inject the role into the request for the handler to use if needed
      request.userRole = userRole;

      // Pass control to the original handler
      return await handler(request, context);
    } catch (error) {
      console.error('Role Auth Wrapper Error:', error);
      return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
    }
  };
}

/**
 * Backward compatibility wrapper for withAdminAuth
 */
export function withAdminAuth(handler) {
  return withRoleAuth(handler, ['admin']);
}

/**
 * Utility function to directly check role authorization inside Server Actions or API routes.
 */
export async function requireRole(allowedRoles = ['admin']) {
  try {
    let isAuthorized = false;
    let userRole = null;
    let user = null;

    const supabase = createClient();
    if (supabase) {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session?.user) {
        user = session.user;
        const { data: roleData } = await supabase
          .from('user_roles')
          .select('role')
          .eq('user_id', session.user.id)
          .single();

        let currentRole = roleData?.role || (session.user.email === 'admin@baolongscrap.vn' ? 'admin' : null);

        if (currentRole && allowedRoles.includes(currentRole)) {
          isAuthorized = true;
          userRole = currentRole;
        }
      }
    }

    if (!isAuthorized) {
      return { authorized: false, error: 'Unauthorized or insufficient permissions' };
    }

    return { authorized: true, role: userRole, user };
  } catch (error) {
    console.error('requireRole verification failed:', error);
    return { authorized: false, error: 'Internal Server Error' };
  }
}

/**
 * Backward compatibility wrapper for requireAdmin
 */
export async function requireAdmin() {
  const result = await requireRole(['admin']);
  if (!result.authorized) {
    return NextResponse.json({ success: false, error: result.error }, { status: 403 });
  }
  return null;
}
