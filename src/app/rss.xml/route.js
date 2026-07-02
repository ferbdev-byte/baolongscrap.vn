import RSS from 'rss';
import { getAllBlogs } from '@/src/utils/getBlogs';
import siteMetadata from '@/src/utils/siteMetaData';

export async function GET() {
  const allBlogs = await getAllBlogs();
  const publishedBlogs = allBlogs
    .filter(blog => blog.isPublished)
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));

  const rssFeed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${siteMetadata.title}</title>
    <link>${siteMetadata.siteUrl}</link>
    <description>${siteMetadata.description}</description>
    <language>vi-VN</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${siteMetadata.siteUrl}/rss.xml" rel="self" type="application/rss+xml"/>
    ${publishedBlogs
      .map(
        blog => `
    <item>
      <title><![CDATA[${blog.title}]]></title>
      <link>${siteMetadata.siteUrl}/blogs/${blog._raw.flattenedPath}</link>
      <description><![CDATA[${blog.description}]]></description>
      <pubDate>${new Date(blog.publishedAt).toUTCString()}</pubDate>
      <guid>${siteMetadata.siteUrl}/blogs/${blog._raw.flattenedPath}</guid>
      <author>${blog.author || siteMetadata.author}</author>
      ${blog.tags.map(tag => `<category>${tag}</category>`).join('\n      ')}
    </item>`
      )
      .join('\n')}
  </channel>
</rss>`;

  return new Response(rssFeed, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
