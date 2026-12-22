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

  // lastmod must be a real change date or Google stops trusting it: home and /blog change when a post does,
  // the other pages have no stored edit date, so they send none instead of "now" (which moved every 5 minutes)
  const newestPost = blogUrls.reduce(
    (max, item) => (!max || item.lastModified > max ? item.lastModified : max),
    undefined
  );
  const routes = [
    '',
    '/blog',
    '/ho-so-nang-luc',
    '/about',
    '/contact',
    '/careers',
    '/chinh-sach-bao-mat',
  ].map(route => ({
    url: `${siteMetadata.siteUrl}${route}`,
    ...(newestPost && (route === '' || route === '/blog') && { lastModified: newestPost }),
    changeFrequency: 'monthly',
    priority: route === '' ? 1.0 : 0.7,
  }));

  const localUrls = LOCAL_PAGES.map(page => ({
    url: `${siteMetadata.siteUrl}/${page.slug}`,
    changeFrequency: 'monthly',
    priority: 0.9,
  }));

  return [...routes, ...localUrls, ...blogUrls];
}
