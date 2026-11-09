import { getAllBlogs } from '@/src/utils/getBlogs';
import siteMetadata from '@/src/utils/siteMetaData';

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

  return [...routes, ...blogUrls];
}
