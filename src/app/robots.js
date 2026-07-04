import siteMetadata from '@/src/utils/siteMetaData';

export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/admin/*', '/api/admin/*', '/*?*sort=*', '/*?*filter=*'],
    },
    sitemap: `${siteMetadata.siteUrl}/sitemap.xml`,
  };
}
