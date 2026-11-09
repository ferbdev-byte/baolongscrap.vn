import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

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
 * GET /api/blogs/[slug]/analytics
 * Get complete analytics for a blog post
 *
 * Returns:
 * - Total views, unique views
 * - Total likes
 * - Total comments (approved)
 * - View history (last 30 days)
 * - Referrer breakdown
 */
export async function GET(request, { params }) {
  try {
    const { slug } = params;

    // Get basic analytics
    const { data: analytics, error: analyticsError } = await supabaseAdmin
      .from('blog_analytics')
      .select('*')
      .eq('slug', slug)
      .single();

    if (analyticsError && analyticsError.code !== 'PGRST116') {
      throw analyticsError;
    }

    // Get view history (last 30 days)
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();

    const { data: viewHistory, error: viewHistoryError } = await supabaseAdmin
      .from('blog_views_log')
      .select('viewed_at')
      .eq('blog_slug', slug)
      .gte('viewed_at', thirtyDaysAgo)
      .order('viewed_at', { ascending: true });

    if (viewHistoryError) {
      console.error('Error fetching view history:', viewHistoryError);
    }

    // Group views by date
    const viewsByDate = {};
    if (viewHistory) {
      viewHistory.forEach(view => {
        const date = new Date(view.viewed_at).toISOString().split('T')[0];
        viewsByDate[date] = (viewsByDate[date] || 0) + 1;
      });
    }

    // Get referrer breakdown
    const { data: referrers, error: referrersError } = await supabaseAdmin
      .from('blog_views_log')
      .select('referrer')
      .eq('blog_slug', slug)
      .gte('viewed_at', thirtyDaysAgo);

    if (referrersError) {
      console.error('Error fetching referrers:', referrersError);
    }

    // Group referrers
    const referrerBreakdown = {};
    if (referrers) {
      referrers.forEach(({ referrer }) => {
        let source = 'Unknown';
        if (referrer === 'direct') source = 'Direct';
        else {
          // A junk Referer stored once must not break this endpoint
          try {
            source = new URL(referrer).hostname || 'Unknown';
          } catch {}
        }
        referrerBreakdown[source] = (referrerBreakdown[source] || 0) + 1;
      });
    }

    // Get comment count (approved only for public)
    const { count: commentCount } = await supabaseAdmin
      .from('blog_comments')
      .select('*', { count: 'exact', head: true })
      .eq('blog_slug', slug)
      .eq('is_approved', true);

    return NextResponse.json({
      success: true,
      analytics: {
        slug: analytics?.slug || slug,
        title: analytics?.title || slug,
        total_views: analytics?.total_views || 0,
        unique_views: analytics?.unique_views || 0,
        total_likes: analytics?.total_likes || 0,
        total_comments: commentCount || 0,
        created_at: analytics?.created_at,
        updated_at: analytics?.updated_at,
      },
      view_history: Object.entries(viewsByDate).map(([date, views]) => ({
        date,
        views,
      })),
      referrer_breakdown: Object.entries(referrerBreakdown)
        .map(([source, count]) => ({ source, count }))
        .sort((a, b) => b.count - a.count),
    });
  } catch (error) {
    console.error('Error fetching analytics:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to fetch analytics',
      },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/blogs/[slug]/analytics
 * Sync the analytics row's title from the published blog.
 * The title comes from the blogs table, never from the (public) request body,
 * and unknown slugs are rejected.
 */
export async function PUT(request, { params }) {
  try {
    const { slug } = params;
    const { data: blog } = await supabaseAdmin
      .from('blogs')
      .select('title')
      .eq('slug', slug)
      .maybeSingle();

    if (!blog) {
      return NextResponse.json({ success: false, error: 'Blog not found' }, { status: 404 });
    }
    const { title } = blog;

    // Upsert analytics entry
    const { data, error } = await supabaseAdmin
      .from('blog_analytics')
      .upsert(
        {
          slug,
          title,
        },
        {
          onConflict: 'slug',
        }
      )
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({
      success: true,
      analytics: data,
    });
  } catch (error) {
    console.error('Error updating analytics:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to update analytics',
      },
      { status: 500 }
    );
  }
}
