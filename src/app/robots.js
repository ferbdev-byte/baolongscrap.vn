import siteMetadata from '@/src/utils/siteMetaData';

const DISALLOW = ['/*?*sort=*', '/*?*filter=*'];

export default function robots() {
  return {
    // AI search crawlers named on purpose, so the welcome is explicit; a bot reads only its own group,
    // hence the same disallow list in both
    rules: [
      { userAgent: '*', allow: '/', disallow: DISALLOW },
      {
        userAgent: ['OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'PerplexityBot'],
        allow: '/',
        disallow: DISALLOW,
      },
    ],
    sitemap: `${siteMetadata.siteUrl}/sitemap.xml`,
  };
}
