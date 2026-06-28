import { NextResponse } from 'next/server';
import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import { withRoleAuth } from '@/src/lib/auth/admin';

// Use service role to bypass RLS
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

const supabaseAdmin =
  supabaseUrl && supabaseServiceKey
    ? createSupabaseClient(supabaseUrl, supabaseServiceKey, {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      })
    : null;

/**
 * GET /api/admin/comments
 * Get all comments (including pending) for admin dashboard
 *
 * Query params:
 * - status: 'all' | 'pending' | 'approved'
 */
export const GET = withRoleAuth(
  async request => {
    try {
      const { searchParams } = new URL(request.url);
      const status = searchParams.get('status') || 'all';

      let query = supabaseAdmin
        .from('blog_comments')
        .select('*')
        .order('created_at', { ascending: false });

      if (status === 'approved') {
        query = query.eq('is_approved', true);
      } else if (status === 'pending') {
        query = query.eq('is_approved', false);
      }

      const { data, error } = await query;

      if (error) throw error;

      return NextResponse.json({
        success: true,
        comments: data || [],
        total: data?.length || 0,
      });
    } catch (error) {
      console.error('Error fetching admin comments:', error);
      return NextResponse.json(
        {
          success: false,
          error: error.message || 'Failed to fetch comments',
        },
        { status: 500 }
      );
    }
  },
  ['admin', 'employee']
);

/**
 * PATCH /api/admin/comments
 * Update comment status (approve/reject)
 *
 * Body: {
 *   comment_id: string,
 *   is_approved: boolean
 * }
 */
export const PATCH = withRoleAuth(
  async request => {
    try {
      const body = await request.json();
      const { comment_id, is_approved } = body;

      if (!comment_id || typeof is_approved !== 'boolean') {
        return NextResponse.json(
          {
            success: false,
            error: 'comment_id and is_approved are required',
          },
          { status: 400 }
        );
      }

      const { data, error } = await supabaseAdmin
        .from('blog_comments')
        .update({ is_approved })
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
  },
  ['admin', 'employee']
);

/**
 * DELETE /api/admin/comments
 * Delete a comment
 *
 * Query params:
 * - comment_id: string
 */
export const DELETE = withRoleAuth(async request => {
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
});
