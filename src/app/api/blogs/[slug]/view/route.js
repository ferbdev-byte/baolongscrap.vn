import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { headers } from 'next/headers';
import { checkRateLimit } from '@/src/lib/rateLimit';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

const supabaseAdmin =
  supabaseUrl && supabaseServiceKey
    ? createClient(supabaseUrl, supabaseServiceKey, {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      })
    : null;

/**
 * POST /api/blogs/[slug]/view
 * Track a blog post view
 *
 * Body: { sessionId: string (optional) }
 */
export async function POST(request, { params }) {
  try {
    // Thêm Rate Limiting (Tối đa 15 lần view mỗi phút từ 1 IP)
    const rateLimitResponse = checkRateLimit(request, 'blog_view', 15, 60000);
    if (rateLimitResponse) return rateLimitResponse;

    const { slug } = params;
    const body = await request.json().catch(() => ({}));
    // These go into a PostgREST .or() string, so accept only well-formed ids
    const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    const userId = UUID.test(body.userId || '') ? body.userId : null;
    const sessionId = /^[\w-]{1,100}$/.test(body.sessionId || '') ? body.sessionId : null;

    // Get request metadata
    const headersList = headers();
    const ip = headersList.get('x-forwarded-for') || headersList.get('x-real-ip') || 'unknown';
    const userAgent = headersList.get('user-agent') || 'unknown';
    const referrer = headersList.get('referer') || 'direct';

    // Check if this view should count (prevent duplicate views within 30 minutes)
    const thirtyMinutesAgo = new Date(Date.now() - 30 * 60 * 1000).toISOString();

    const dedupe = [userId && `user_id.eq.${userId}`, sessionId && `session_id.eq.${sessionId}`]
      .filter(Boolean)
      .join(',');

    const { data: recentView } = dedupe
      ? await supabaseAdmin
          .from('blog_views_log')
          .select('id')
          .eq('blog_slug', slug)
          .or(dedupe)
          .gte('viewed_at', thirtyMinutesAgo)
          .limit(1)
          .maybeSingle()
      : { data: null };

    // If view already exists within 30 minutes, don't count it
    if (recentView) {
      return NextResponse.json({
        success: true,
        counted: false,
        message: 'View already counted recently',
      });
    }

    // Log the view
    const { error: logError } = await supabaseAdmin.from('blog_views_log').insert({
      blog_slug: slug,
      user_id: userId || null,
      session_id: sessionId || null,
      ip_address: ip,
      user_agent: userAgent,
      referrer: referrer,
    });

    if (logError) {
      console.error('Error logging view:', logError);
      throw logError;
    }

    // Get updated analytics
    const { data: analytics } = await supabaseAdmin
      .from('blog_analytics')
      .select('total_views, unique_views')
      .eq('slug', slug)
      .single();

    return NextResponse.json({
      success: true,
      counted: true,
      analytics,
    });
  } catch (error) {
    console.error('Error tracking view:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to track view',
      },
      { status: 500 }
    );
  }
}

/**
 * GET /api/blogs/[slug]/view
 * Get view count for a blog post
 */
export async function GET(request, { params }) {
  try {
    const { slug } = params;

    const { data, error } = await supabaseAdmin
      .from('blog_analytics')
      .select('total_views, unique_views')
      .eq('slug', slug)
      .single();

    if (error && error.code !== 'PGRST116') {
      throw error;
    }

    return NextResponse.json({
      success: true,
      views: data || { total_views: 0, unique_views: 0 },
    });
  } catch (error) {
    console.error('Error fetching views:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to fetch views',
      },
      { status: 500 }
    );
  }
}
