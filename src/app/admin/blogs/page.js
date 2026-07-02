import BlogsClient from './BlogsClient';
import { createClient } from '@supabase/supabase-js';

export const metadata = {
  title: 'Quản lý bài viết | Admin',
};
export const revalidate = 0; // Không cache trang admin

export default async function BlogsManagementPage() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

  const supabase = createClient(supabaseUrl, supabaseServiceKey, {
    auth: { persistSession: false },
  });

  // Lấy dữ liệu từ bảng blogs
  const { data: blogs, error } = await supabase
    .from('blogs')
    .select('id, title, slug, description, author, published_at, is_published')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching blogs from Supabase:', error);
  }

  return <BlogsClient initialBlogs={blogs || []} />;
}
