import { NextResponse } from 'next/server';
import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import { withRoleAuth } from '@/src/lib/auth/admin';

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

// Lấy danh sách blogs (Admin)
export const GET = withRoleAuth(
  async request => {
    try {
      if (!supabaseAdmin) throw new Error('Supabase Client not initialized');

      const { data: blogs, error } = await supabaseAdmin
        .from('blogs')
        .select('id, title, slug, author, published_at, is_published, created_at')
        .order('created_at', { ascending: false });

      if (error) throw error;

      return NextResponse.json({ success: true, blogs });
    } catch (error) {
      console.error('Error fetching blogs:', error);
      return NextResponse.json(
        { success: false, error: error.message || 'Failed to fetch blogs' },
        { status: 500 }
      );
    }
  },
  ['admin', 'editor']
);

// Tạo bài viết mới
export const POST = withRoleAuth(
  async request => {
    try {
      if (!supabaseAdmin) throw new Error('Supabase Client not initialized');

      const body = await request.json();
      const { title, slug, description, content, image, author, tags, is_published } = body;

      if (!title || !slug || !content || !author) {
        return NextResponse.json(
          { success: false, error: 'Thiếu thông tin bắt buộc (title, slug, content, author)' },
          { status: 400 }
        );
      }

      const { data, error } = await supabaseAdmin
        .from('blogs')
        .insert([
          {
            title,
            slug,
            description: description || '',
            content,
            image,
            author,
            tags: tags || [],
            is_published: is_published ?? true,
            published_at: new Date().toISOString(),
          },
        ])
        .select()
        .single();

      if (error) {
        // Lỗi trùng slug
        if (error.code === '23505') {
          return NextResponse.json(
            { success: false, error: 'Đường dẫn (slug) đã tồn tại. Vui lòng chọn slug khác.' },
            { status: 400 }
          );
        }
        throw error;
      }

      revalidatePath('/', 'layout'); // show the new post immediately on cached pages

      return NextResponse.json({ success: true, blog: data });
    } catch (error) {
      console.error('Error creating blog:', error);
      return NextResponse.json(
        { success: false, error: error.message || 'Failed to create blog' },
        { status: 500 }
      );
    }
  },
  ['admin', 'editor']
);

// Xóa bài viết
import { revalidatePath } from 'next/cache';

export const DELETE = withRoleAuth(
  async request => {
    try {
      if (!supabaseAdmin) throw new Error('Supabase Client not initialized');

      const { searchParams } = new URL(request.url);
      const id = searchParams.get('id');

      if (!id) {
        return NextResponse.json({ success: false, error: 'Thiếu ID bài viết' }, { status: 400 });
      }

      const { error } = await supabaseAdmin.from('blogs').delete().eq('id', id);

      if (error) throw error;

      // Đánh thức Server: Xóa Cache của trang chủ và trang blog
      revalidatePath('/', 'layout');

      return NextResponse.json({ success: true });
    } catch (error) {
      console.error('Error deleting blog:', error);
      return NextResponse.json(
        { success: false, error: error.message || 'Failed to delete blog' },
        { status: 500 }
      );
    }
  },
  ['admin', 'editor']
);
