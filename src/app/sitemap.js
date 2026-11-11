import { getAllBlogs } from '@/src/utils/getBlogs';
import siteMetadata from '@/src/utils/siteMetaData';
import { LOCAL_PAGES } from '@/src/data/localPages';

// Rebuilt every 5 minutes, like the blog pages: a post published in tracking reaches the sitemap without a deploy
export const revalidate = 300;

export default async function sitemap() {
  const allBlogs = await getAllBlogs();
  const blogUrls = allBlogs
    .filter(blog => blog.isPublished)
    .map(blog => ({
      url: `${siteMetadata.siteUrl}/blogs/${blog._raw.flattenedPath}`,
      lastModified: new Date(blog.updatedAt || blog.publishedAt),
      changeFrequency: 'weekly',
      priority: 0.8,
    }));

  const routes = ['', '/blog', '/about', '/contact', '/careers', '/chinh-sach-bao-mat'].map(route => ({
    url: `${siteMetadata.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: route === '' ? 1.0 : 0.7,
  }));

  const localUrls = LOCAL_PAGES.map(page => ({
    url: `${siteMetadata.siteUrl}/${page.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.9,
  }));

  return [...routes, ...localUrls, ...blogUrls];
}
