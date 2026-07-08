import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import xss from 'xss';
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
 * GET /api/blogs/[slug]/comments
 * Get all approved comments for a blog post
 *
 * Query params:
 * - includeUnapproved: boolean (admin only)
 */
export async function GET(request, { params }) {
  try {
    const { slug } = params;
    const { searchParams } = new URL(request.url);
    const includeUnapproved = searchParams.get('includeUnapproved') === 'true';

    let query = supabaseAdmin
      .from('blog_comments')
      .select('*')
      .eq('blog_slug', slug)
      .order('created_at', { ascending: false });

    // Only show approved comments unless explicitly requested
    if (!includeUnapproved) {
      query = query.eq('is_approved', true);
    }

    const { data, error } = await query;

    if (error) throw error;

    // Build nested comment tree
    const commentMap = {};
    const rootComments = [];

    // First pass: create map of all comments
    data.forEach(comment => {
      commentMap[comment.id] = { ...comment, replies: [] };
    });

    // Second pass: build tree structure
    data.forEach(comment => {
      if (comment.parent_id) {
        // This is a reply
        if (commentMap[comment.parent_id]) {
          commentMap[comment.parent_id].replies.push(commentMap[comment.id]);
        }
      } else {
        // This is a root comment
        rootComments.push(commentMap[comment.id]);
      }
    });

    return NextResponse.json({
      success: true,
      comments: rootComments,
      total: data.length,
    });
  } catch (error) {
    console.error('Error fetching comments:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to fetch comments',
      },
      { status: 500 }
    );
  }
}

/**
 * POST /api/blogs/[slug]/comments
 * Add a new comment to a blog post
 *
 * Body: {
 *   author_name: string,
 *   author_email: string,
 *   author_avatar?: string,
 *   content: string,
 *   parent_id?: string (for replies),
 *   user_id?: string
 * }
 */
export async function POST(request, { params }) {
  try {
    // Thêm Rate Limiting (Tối đa 10 bình luận mỗi phút từ 1 IP)
    const rateLimitResponse = checkRateLimit(request, 'blog_comment', 10, 60000);
    if (rateLimitResponse) return rateLimitResponse;

    const { slug } = params;
    const body = await request.json();
    const { author_name, author_email, author_avatar, content, parent_id, user_id } = body;

    // Validation
    if (!author_name || !author_email || !content) {
      return NextResponse.json(
        {
          success: false,
          error: 'author_name, author_email, and content are required',
        },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(author_email)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid email address',
        },
        { status: 400 }
      );
    }

    // Content length validation
    if (content.length < 3 || content.length > 5000) {
      return NextResponse.json(
        {
          success: false,
          error: 'Comment must be between 3 and 5000 characters',
        },
        { status: 400 }
      );
    }

    // Sanitize inputs (XSS Protection)
    const safeAuthorName = xss(author_name);
    const safeContent = xss(content);

    // Insert comment
    const { data, error } = await supabaseAdmin
      .from('blog_comments')
      .insert({
        blog_slug: slug,
        user_id: user_id || null,
        author_name: safeAuthorName,
        author_email,
        author_avatar: author_avatar || null,
        content: safeContent,
        parent_id: parent_id || null,
        is_approved: false, // Requires moderation
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({
      success: true,
      comment: data,
      message: 'Comment submitted successfully. It will be visible after approval.',
    });
  } catch (error) {
    console.error('Error creating comment:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to create comment',
      },
      { status: 500 }
    );
  }
}

/**
 * PATCH /api/blogs/[slug]/comments
 * Update a comment (edit content or moderate)
 *
 * Body: {
 *   comment_id: string,
 *   content?: string,
 *   is_approved?: boolean (admin only)
 * }
 */
export async function PATCH(request, { params }) {
  try {
    const body = await request.json();
    const { comment_id, content, is_approved } = body;

    if (!comment_id) {
      return NextResponse.json(
        {
          success: false,
          error: 'comment_id is required',
        },
        { status: 400 }
      );
    }

    const updates = {};
    if (content !== undefined) {
      if (content.length < 3 || content.length > 5000) {
        return NextResponse.json(
          {
            success: false,
            error: 'Comment must be between 3 and 5000 characters',
          },
          { status: 400 }
        );
      }
      updates.content = xss(content); // Sanitize input
    }
    if (is_approved !== undefined) {
      updates.is_approved = is_approved;
    }

    const { data, error } = await supabaseAdmin
      .from('blog_comments')
      .update(updates)
      .eq('id', comment_id)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({
      success: true,
      comment: data,
    });
  } catch (error) {
    console.error('Error updating comment:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to update comment',
      },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/blogs/[slug]/comments
 * Delete a comment
 *
 * Query: ?comment_id=xxx
 */
export async function DELETE(request, { params }) {
  try {
    const { searchParams } = new URL(request.url);
    const comment_id = searchParams.get('comment_id');

    if (!comment_id) {
      return NextResponse.json(
        {
          success: false,
          error: 'comment_id is required',
        },
        { status: 400 }
      );
    }

    const { error } = await supabaseAdmin.from('blog_comments').delete().eq('id', comment_id);

    if (error) throw error;

    return NextResponse.json({
      success: true,
      message: 'Comment deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting comment:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to delete comment',
      },
      { status: 500 }
    );
  }
}
