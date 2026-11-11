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
    image: blog.image?.filePath
      ? `https://baolongscrap.vn${blog.image.filePath.replace('../public', '')}`
      : null,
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
    name: 'Bảo Long Scrap',
    alternateName: ['Công ty TNHH Bảo Long Scrap', 'Bao Long Scrap'],
    url: 'https://baolongscrap.vn',
    logo: 'https://baolongscrap.vn/logo.png',
    description: 'Dịch vụ tiêu hủy tài liệu, thu mua phế liệu chuyên nghiệp tại An Giang',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Rạch Giá',
      addressRegion: 'An Giang',
      addressCountry: 'VN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      areaServed: 'VN',
      availableLanguage: 'Vietnamese',
    },
    sameAs: ['https://www.facebook.com/baolongscrap'],
    serviceArea: {
      '@type': 'Place',
      name: 'An Giang, Việt Nam',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Dịch vụ Bảo Long Scrap',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Tiêu hủy tài liệu',
            description: 'Dịch vụ tiêu hủy tài liệu bảo mật theo chuẩn ISO',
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
    publisher: {
      '@type': 'Organization',
      name: 'Bảo Long Scrap',
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://baolongscrap.vn/search?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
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

export { BlogStructuredData, OrganizationStructuredData, WebsiteStructuredData };
