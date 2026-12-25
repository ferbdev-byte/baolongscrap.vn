import { absoluteImageUrl } from '@/src/utils/seoMeta';
import { COMPANY, LOCAL_PAGES } from '@/src/data/localPages';
import businessData from '@/src/data/businessData.json';
import { CERTIFICATION_SCHEMA, CREDENTIAL_SCHEMA } from '@/src/data/credentials';

/**
 * Structured Data Component for SEO
 * Chỉ thêm metadata JSON-LD, KHÔNG ảnh hưởng thiết kế
 */

const BlogStructuredData = ({ blog }) => {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: blog.title,
    description: blog.description,
    image: absoluteImageUrl(blog.image?.filePath),
    datePublished: blog.publishedAt,
    dateModified: blog.updatedAt || blog.publishedAt,
    author: {
      '@type': 'Organization',
      '@id': COMPANY.orgId,
      name: 'Bảo Long Scrap',
      url: 'https://baolongscrap.vn',
    },
    publisher: {
      '@type': 'Organization',
      '@id': COMPANY.orgId,
      name: 'Bảo Long Scrap',
      logo: {
        '@type': 'ImageObject',
        url: 'https://baolongscrap.vn/logo.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://baolongscrap.vn/blogs/${blog._raw.flattenedPath}`,
    },
  };

  // Thêm keywords nếu có tags
  if (blog.tags && blog.tags.length > 0) {
    structuredData.keywords = blog.tags.join(', ');
  }

  // Trang chủ > Blog > bài viết: the same trail the visible breadcrumb shows
  const breadcrumbData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: 'https://baolongscrap.vn' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://baolongscrap.vn/blog' },
      { '@type': 'ListItem', position: 3, name: blog.title },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify([structuredData, breadcrumbData]),
      }}
    />
  );
};

const OrganizationStructuredData = () => {
  // The one node for the company on every page. Hours, geo and phone come from businessData.json, which the
  // home page used to print as a second node (LocalBusiness) under the same @id as this one (Organization).
  const organizationData = {
    ...businessData,
    alternateName: ['Công ty TNHH Bảo Long Scrap', 'Bao Long Scrap'],
    legalName: COMPANY.legalName,
    taxID: COMPANY.taxId,
    foundingDate: COMPANY.foundingYear,
    logo: 'https://baolongscrap.vn/logo.png',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: COMPANY.phoneIntl,
      email: COMPANY.email,
      contactType: 'customer service',
      areaServed: { '@type': 'AdministrativeArea', name: 'An Giang' },
      availableLanguage: 'Vietnamese',
    },
    areaServed: { '@type': 'AdministrativeArea', name: 'An Giang (gồm Kiên Giang cũ)' },
    hasCredential: CREDENTIAL_SCHEMA,
    hasCertification: CERTIFICATION_SCHEMA,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Dịch vụ Bảo Long Scrap',
      itemListElement: LOCAL_PAGES.map(page => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: page.serviceName,
          description: page.description,
          url: `${COMPANY.siteUrl}/${page.slug}`,
        },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(organizationData),
      }}
    />
  );
};

const WebsiteStructuredData = () => {
  const websiteData = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Bảo Long Scrap',
    alternateName: ['Công ty TNHH Bảo Long Scrap', 'Bao Long Scrap'],
    url: 'https://baolongscrap.vn',
    description:
      'Tiêu hủy tài liệu bảo mật có biên bản, thu gom và xử lý chất thải y tế nguy hại theo hợp đồng tại An Giang, kể cả Kiên Giang cũ',
    publisher: { '@id': COMPANY.orgId },
    // No SearchAction: the site has no /search page, so the template pointed at a 404
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(websiteData),
      }}
    />
  );
};

// One page node plus its "Trang chủ > crumb" trail, for top-level pages such as /contact and /blog
// `faq` ([{ q, a }]) is optional: pass the same list the page shows, and a FAQPage node joins the graph
const PageStructuredData = ({ type, path, name, description, crumb, faq }) => {
  const url = `${COMPANY.siteUrl}${path}`;
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': type,
        '@id': `${url}#webpage`,
        url,
        name,
        description,
        inLanguage: 'vi-VN',
        isPartOf: { '@type': 'WebSite', url: `${COMPANY.siteUrl}/` },
        about: { '@id': COMPANY.orgId },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: `${COMPANY.siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: crumb, item: url },
        ],
      },
      ...(faq?.length
        ? [
            {
              '@type': 'FAQPage',
              '@id': `${url}#faq`,
              mainEntity: faq.map(item => ({
                '@type': 'Question',
                name: item.q,
                acceptedAnswer: { '@type': 'Answer', text: item.a },
              })),
            },
          ]
        : []),
    ],
  };
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
};

export {
  BlogStructuredData,
  OrganizationStructuredData,
  PageStructuredData,
  WebsiteStructuredData,
};
