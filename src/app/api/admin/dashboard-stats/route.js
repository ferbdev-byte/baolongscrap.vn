import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { withRoleAuth } from '@/src/lib/auth/admin';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: { persistSession: false },
});

export const GET = withRoleAuth(async () => {
  try {
    // Parallel queries for dashboard stats
    const [
      blogsResult,
      contactsResult,
      commentsResult,
      viewsResult,
      topPostsResult,
      recentContactsResult,
      dailyViewsResult,
    ] = await Promise.all([
      // Total published blogs
      supabase.from('blogs').select('id', { count: 'exact', head: true }).eq('is_published', true),
      // Unread contacts
      supabase.from('contacts').select('id', { count: 'exact', head: true }).eq('is_read', false),
      // Pending comments
      supabase
        .from('blog_comments')
        .select('id', { count: 'exact', head: true })
        .eq('is_approved', false),
      // Total views (all time)
      supabase.from('blog_views_log').select('id', { count: 'exact', head: true }),
      // Top 5 posts by views
      supabase
        .from('blog_analytics')
        .select('slug, total_views')
        .order('total_views', { ascending: false })
        .limit(5),
      // Recent 3 contacts
      supabase
        .from('contacts')
        .select('id, name, email, subject, message, created_at, is_read')
        .order('created_at', { ascending: false })
        .limit(3),
      // Daily views for last 7 days
      supabase
        .from('blog_views_log')
        .select('viewed_at')
        .gte('viewed_at', new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()),
    ]);

    // Process daily views into chart data
    const dailyViews = {};
    const now = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const key = d.toISOString().split('T')[0];
      dailyViews[key] = 0;
    }
    if (dailyViewsResult.data) {
      for (const view of dailyViewsResult.data) {
        const key = new Date(view.viewed_at).toISOString().split('T')[0];
        if (dailyViews[key] !== undefined) {
          dailyViews[key]++;
        }
      }
    }

    const chartData = Object.entries(dailyViews).map(([date, views]) => ({
      date,
      label: new Date(date).toLocaleDateString('vi-VN', { weekday: 'short', day: 'numeric' }),
      views,
    }));

    // Enrich top posts with blog titles
    let topPosts = [];
    if (topPostsResult.data && topPostsResult.data.length > 0) {
      const slugs = topPostsResult.data.map(p => p.slug);
      const { data: blogTitles } = await supabase
        .from('blogs')
        .select('slug, title')
        .in('slug', slugs);

      const titleMap = {};
      if (blogTitles) {
        for (const b of blogTitles) {
          titleMap[b.slug] = b.title;
        }
      }
      topPosts = topPostsResult.data.map(p => ({
        slug: p.slug,
        title: titleMap[p.slug] || p.slug,
        views: p.total_views,
      }));
    }

    return NextResponse.json({
      success: true,
      stats: {
        totalBlogs: blogsResult.count || 0,
        unreadContacts: contactsResult.count || 0,
        pendingComments: commentsResult.count || 0,
        totalViews: viewsResult.count || 0,
      },
      chartData,
      topPosts,
      recentContacts: recentContactsResult.data || [],
    });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}, ['admin', 'super_admin']);
