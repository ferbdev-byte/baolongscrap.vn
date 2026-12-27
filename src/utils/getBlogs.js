import { createClient } from '@supabase/supabase-js';
import GithubSlugger from 'github-slugger';
import { fetchTrackingContent } from '@/src/lib/trackingContent';
import { isHiddenPost, POST_META_FIXES, rewriteOldPostLinks } from '@/src/data/hiddenPosts';
import { LOCAL_POSTS } from '@/src/data/localPosts';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: { persistSession: false },
});

// Hàm regex đơn giản để bóc tách Table of Content từ nội dung Markdown
function extractTOC(content) {
  // Same slugger as rehype-slug in RenderMdx, so TOC links match the heading ids
  const slugger = new GithubSlugger();
  const headingRegex = /^(#{1,6})\s+(.+)$/gm;
  const toc = [];
  let match;
  while ((match = headingRegex.exec(content)) !== null) {
    const depth = match[1].length;
    const text = match[2].replace(/[*_`]/g, '').trim();
    const slug = slugger.slug(text); // every heading, so duplicate counters stay in sync
    if (depth === 2 || depth === 3) toc.push({ level: depth === 2 ? 'two' : 'three', text, slug });
  }
  return toc;
}

/**
 * Lấy tất cả bài viết từ Supabase và format về chuẩn giống Contentlayer cũ
 * để tránh việc phải sửa lại các component UI cũ.
 */
async function readBlogRows() {
  // tracking is the system of record for the posts; Supabase stays the fallback while the two run side by side.
  // An empty answer counts as a failed one for now, so a mistake over there can never blank the blog.
  const tracked = await fetchTrackingContent();
  if (tracked && tracked.posts.length > 0) return tracked.posts;

  const { data, error } = await supabase
    .from('blogs')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching blogs from Supabase:', error);
    return null;
  }
  return data;
}

export async function getAllBlogs() {
  const rows = (await readBlogRows()) || [];
  // Repo posts after the source's own; a post with the same slug in tracking or Supabase wins
  const merged = rows.concat(LOCAL_POSTS.filter(post => !rows.some(row => row.slug === post.slug)));
  // Hidden here, once, so every page, the sitemap and rss leave them out whichever source answered
  const blogs = merged.filter(blog => !isHiddenPost(blog.slug));

  return blogs.map(blog => {
    // Xử lý ảnh vì Contentlayer cũ trả về object image { filePath, blurhashDataUrl, width, height }
    let imageObj = {
      filePath: blog.image || '/images/default-blog.jpg',
      blurhashDataUrl: '',
      width: 1200,
      height: 630,
    };

    // links to redirected posts point straight at where the 301 lands
    const content = rewriteOldPostLinks(blog.content);

    return {
      _id: blog.id,
      title: blog.title,
      description: blog.description,
      ...POST_META_FIXES[blog.slug],
      content,
      toc: extractTOC(content),
      body: {
        raw: content,
        code: content, // Sẽ được parse bằng next-mdx-remote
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
