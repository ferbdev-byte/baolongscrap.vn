import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';
import { createClient as createServerClient } from '@/src/lib/supabase/server';
import { sendPushToTokens } from '@/src/lib/pushNotifications';

const MASTER_ADMIN_IDS = [
  '199b2473-1d81-4721-8696-8c9cb48cae4e',
  '3b94d735-6570-4608-921b-54937ec151be',
];

/**
 * Who is calling? Server-to-server callers use x-admin-api-key; the mobile app
 * sends `Authorization: Bearer <access_token>`; the web admin has a cookie.
 * Tokens are verified with Supabase Auth (getUser), never just decoded.
 */
async function resolveCaller(request, supabaseAdmin) {
  const apiKey = request.headers.get('x-admin-api-key');
  if (apiKey && apiKey === process.env.ADMIN_API_KEY) return { role: 'admin' };

  let user = null;
  const bearer = request.headers.get('authorization')?.replace(/^Bearer\s+/i, '');
  if (bearer) {
    const { data } = await supabaseAdmin.auth.getUser(bearer);
    user = data?.user || null;
  } else {
    const { data } = await createServerClient().auth.getUser();
    user = data?.user || null;
  }
  if (!user) return null;

  const { data: roleData } = await supabaseAdmin
    .from('user_roles')
    .select('role')
    .eq('user_id', user.id)
    .single();
  return { user, role: roleData?.role || null };
}

export async function POST(request) {
  try {
    const supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY
    );

    const caller = await resolveCaller(request, supabaseAdmin);
    if (!caller) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { target, userId, data } = body;
    const title = String(body.title || '').slice(0, 100);
    const message = String(body.message || '').slice(0, 300);
    if (!title || !message) {
      return NextResponse.json({ success: false, error: 'title and message are required' }, { status: 400 });
    }

    let tokens = [];

    if (target === 'user' && userId) {
      // Pushing to an arbitrary person is admin-only
      if (caller.role !== 'admin') {
        return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 });
      }
      const { data: devices } = await supabaseAdmin
        .from('admin_devices')
        .select('push_token')
        .eq('user_id', userId);
      tokens = (devices || []).map(d => d.push_token).filter(Boolean);
    } else if (target === 'admins') {
      // Any signed-in staff member may notify admins (e.g. a new leave request)
      const { data: roles } = await supabaseAdmin.from('user_roles').select('user_id').eq('role', 'admin');
      const adminIds = [...new Set([...(roles || []).map(r => r.user_id), ...MASTER_ADMIN_IDS])];
      const { data: devices } = await supabaseAdmin
        .from('admin_devices')
        .select('push_token')
        .in('user_id', adminIds);
      tokens = (devices || []).map(d => d.push_token).filter(Boolean);
    } else {
      return NextResponse.json({ success: false, error: 'Invalid target' }, { status: 400 });
    }

    if (tokens.length === 0) {
      return NextResponse.json({ success: true, message: 'No devices found' });
    }

    await sendPushToTokens(tokens, title, message, data || {});
    return NextResponse.json({ success: true, sent: tokens.length });
  } catch (error) {
    console.error('Push notification error:', error);
    return NextResponse.json({ success: false, error: 'Failed to send notification' }, { status: 500 });
  }
}
