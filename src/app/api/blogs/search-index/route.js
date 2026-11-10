import { NextResponse } from 'next/server';
import { getAllBlogs } from '@/src/utils/getBlogs';

// The header search used to read Supabase straight from the browser. It now asks this route, which reads the same source as the
// pages (tracking, with the old source as the fallback), so search never shows a post the pages do not.
export const revalidate = 300;

export async function GET() {
  try {
    const blogs = await getAllBlogs();
    return NextResponse.json(
      blogs
        .filter(blog => blog.isPublished)
        .map(blog => ({
          title: blog.title,
          slug: blog._raw.flattenedPath,
          description: blog.description,
          tags: blog.tags,
        }))
    );
  } catch (error) {
    console.error('Error building the search index:', error && error.name ? error.name : 'error');
    return NextResponse.json([], { status: 500 });
  }
}
