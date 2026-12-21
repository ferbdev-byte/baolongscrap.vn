import { absoluteImageUrl } from '@/src/utils/seoMeta';
import { COMPANY } from '@/src/data/localPages';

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
      name: 'Bảo Long Scrap',
      url: 'https://baolongscrap.vn',
    },
    publisher: {
      '@type': 'Organization',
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
  const organizationData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': COMPANY.orgId,
    name: 'Bảo Long Scrap',
    alternateName: ['Công ty TNHH Bảo Long Scrap', 'Bao Long Scrap'],
    legalName: COMPANY.legalName,
    taxID: COMPANY.taxId,
    foundingDate: COMPANY.foundingYear,
    url: 'https://baolongscrap.vn',
    logo: 'https://baolongscrap.vn/logo.png',
    description: 'Dịch vụ tiêu hủy tài liệu, thu mua phế liệu chuyên nghiệp tại An Giang',
    address: {
      '@type': 'PostalAddress',
      streetAddress: COMPANY.streetAddress,
      addressLocality: 'Rạch Giá',
      addressRegion: 'An Giang',
      addressCountry: 'VN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: COMPANY.phoneIntl,
      email: COMPANY.email,
      contactType: 'customer service',
      areaServed: { '@type': 'AdministrativeArea', name: 'An Giang' },
      availableLanguage: 'Vietnamese',
    },
    sameAs: COMPANY.sameAs,
    areaServed: { '@type': 'AdministrativeArea', name: 'An Giang (gồm Kiên Giang cũ)' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Dịch vụ Bảo Long Scrap',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Tiêu hủy tài liệu',
            description: 'Dịch vụ tiêu hủy tài liệu bảo mật tại An Giang',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Thu mua phế liệu',
            description: 'Thu mua phế liệu sắt, thép, đồng, nhôm, inox',
          },
        },
      ],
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
    description: 'Dịch vụ tiêu hủy tài liệu và thu mua phế liệu chuyên nghiệp tại An Giang',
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
const PageStructuredData = ({ type, path, name, description, crumb }) => {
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
