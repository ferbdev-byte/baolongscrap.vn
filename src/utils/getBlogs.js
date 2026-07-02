import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: { persistSession: false },
});

// Hàm regex đơn giản để bóc tách Table of Content từ nội dung Markdown
function extractTOC(content) {
  const headingRegex = /^(#{2,3})\s+(.+)$/gm;
  const toc = [];
  let match;
  while ((match = headingRegex.exec(content)) !== null) {
    const level = match[1].length === 2 ? 'two' : 'three';
    const text = match[2];
    const slug = text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
    toc.push({ level, text, slug });
  }
  return toc;
}

/**
 * Lấy tất cả bài viết từ Supabase và format về chuẩn giống Contentlayer cũ
 * để tránh việc phải sửa lại các component UI cũ.
 */
export async function getAllBlogs() {
  const { data: blogs, error } = await supabase
    .from('blogs')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching blogs from Supabase:', error);
    return [];
  }

  return blogs.map(blog => {
    // Xử lý ảnh vì Contentlayer cũ trả về object image { filePath, blurhashDataUrl, width, height }
    let imageObj = {
      filePath: blog.image || '/images/default-blog.jpg',
      blurhashDataUrl: '',
      width: 1200,
      height: 630,
    };

    return {
      _id: blog.id,
      title: blog.title,
      description: blog.description,
      content: blog.content,
      toc: extractTOC(blog.content),
      body: {
        raw: blog.content,
        code: blog.content, // Sẽ được parse bằng next-mdx-remote
      },
      image: imageObj,
      author: blog.author || 'Admin',
      tags: blog.tags || [],
      isPublished: blog.is_published,
      publishedAt: blog.published_at || blog.created_at,
      updatedAt: blog.updated_at || blog.created_at,
      _raw: {
        flattenedPath: blog.slug,
      },
      url: `/blogs/${blog.slug}`,
      readingTime: {
        text: Math.max(1, Math.ceil((blog.content?.length || 0) / 1000)) + ' min read',
      },
    };
  });
}
