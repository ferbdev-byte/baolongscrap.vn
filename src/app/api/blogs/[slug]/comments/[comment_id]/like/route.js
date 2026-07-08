import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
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
 * POST /api/blogs/[slug]/comments/[comment_id]/like
 * Toggle like on a comment
 *
 * Body: {
 *   sessionId: string,
 *   userId?: string
 * }
 */
export async function POST(request, { params }) {
  try {
    // Thêm Rate Limiting (Tối đa 30 likes bình luận mỗi phút từ 1 IP)
    const rateLimitResponse = checkRateLimit(request, 'comment_like', 30, 60000);
    if (rateLimitResponse) return rateLimitResponse;

    const { comment_id } = params;
    const body = await request.json();
    const { sessionId, userId } = body;

    if (!sessionId && !userId) {
      return NextResponse.json(
        {
          success: false,
          error: 'sessionId or userId is required',
        },
        { status: 400 }
      );
    }

    // Check if already liked
    const { data: existingLike } = await supabaseAdmin
      .from('comment_likes')
      .select('id')
      .eq('comment_id', comment_id)
      .or(`user_id.eq.${userId || 'null'},session_id.eq.${sessionId || 'null'}`)
      .single();

    let action = 'liked';

    if (existingLike) {
      // Unlike
      const { error: deleteError } = await supabaseAdmin
        .from('comment_likes')
        .delete()
        .eq('id', existingLike.id);

      if (deleteError) throw deleteError;
      action = 'unliked';
    } else {
      // Like
      const { error: insertError } = await supabaseAdmin.from('comment_likes').insert({
        comment_id,
        user_id: userId || null,
        session_id: sessionId || null,
      });

      if (insertError) throw insertError;
    }

    // Get updated like count
    const { data: comment } = await supabaseAdmin
      .from('blog_comments')
      .select('likes_count')
      .eq('id', comment_id)
      .single();

    return NextResponse.json({
      success: true,
      action,
      liked: action === 'liked',
      likes_count: comment?.likes_count || 0,
    });
  } catch (error) {
    console.error('Error toggling comment like:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to toggle comment like',
      },
      { status: 500 }
    );
  }
}

/**
 * GET /api/blogs/[slug]/comments/[comment_id]/like
 * Get like count and check if current user liked
 *
 * Query: ?sessionId=xxx&userId=xxx
 */
export async function GET(request, { params }) {
  try {
    const { comment_id } = params;
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get('sessionId');
    const userId = searchParams.get('userId');

    // Get like count
    const { data: comment } = await supabaseAdmin
      .from('blog_comments')
      .select('likes_count')
      .eq('id', comment_id)
      .single();

    // Check if user liked
    let isLiked = false;
    if (sessionId || userId) {
      const { data: like } = await supabaseAdmin
        .from('comment_likes')
        .select('id')
        .eq('comment_id', comment_id)
        .or(`user_id.eq.${userId || 'null'},session_id.eq.${sessionId || 'null'}`)
        .single();

      isLiked = !!like;
    }

    return NextResponse.json({
      success: true,
      likes_count: comment?.likes_count || 0,
      is_liked: isLiked,
    });
  } catch (error) {
    console.error('Error fetching comment likes:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to fetch comment likes',
      },
      { status: 500 }
    );
  }
}
