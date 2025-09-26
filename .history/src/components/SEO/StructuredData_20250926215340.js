/**
 * Structured Data Component for SEO
 * Chỉ thêm metadata JSON-LD, KHÔNG ảnh hưởng thiết kế
 */

const BlogStructuredData = ({ blog }) => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": blog.title,
    "description": blog.description,
    "image": blog.image?.filePath ? `https://baolongscrap.vn${blog.image.filePath.replace('../public', '')}` : null,
    "datePublished": blog.publishedAt,
    "dateModified": blog.updatedAt || blog.publishedAt,
    "author": {
      "@type": "Organization",
      "name": "Bao Long Scrap",
      "url": "https://baolongscrap.vn"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Bao Long Scrap",
      "logo": {
        "@type": "ImageObject",
        "url": "https://baolongscrap.vn/logo.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://baolongscrap.vn/blogs/${blog._raw.flattenedPath}`
    }
  };

  // Thêm keywords nếu có tags
  if (blog.tags && blog.tags.length > 0) {
    structuredData.keywords = blog.tags.join(', ');
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData)
      }}
    />
  );
};

const OrganizationStructuredData = () => {
  const organizationData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Bao Long Scrap",
    "alternateName": ["Công ty TNHH Bao Long Scrap", "Bảo Long Scrap"],
    "url": "https://baolongscrap.vn",
    "logo": "https://baolongscrap.vn/logo.png",
    "description": "Dịch vụ tiêu hủy tài liệu, thu mua phế liệu chuyên nghiệp tại Kiên Giang",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Rạch Giá",
      "addressRegion": "Kiên Giang",
      "addressCountry": "VN"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "areaServed": "VN",
      "availableLanguage": "Vietnamese"
    },
    "sameAs": [
      "https://www.facebook.com/baolongscrap"
    ],
    "serviceArea": {
      "@type": "Place",
      "name": "Kiên Giang, Việt Nam"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Dịch vụ Bao Long Scrap",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Tiêu hủy tài liệu",
            "description": "Dịch vụ tiêu hủy tài liệu bảo mật theo chuẩn ISO"
          }
        },
        {
          "@type": "Offer", 
          "itemOffered": {
            "@type": "Service",
            "name": "Thu mua phế liệu",
            "description": "Thu mua phế liệu sắt, thép, đồng, nhôm, inox"
          }
        }
      ]
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(organizationData)
      }}
    />
  );
};

const WebsiteStructuredData = () => {
  const websiteData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Bao Long Scrap",
    "alternateName": "Công ty TNHH Bao Long Scrap",
    "url": "https://baolongscrap.vn",
    "description": "Dịch vụ tiêu hủy tài liệu và thu mua phế liệu chuyên nghiệp tại Kiên Giang",
    "publisher": {
      "@type": "Organization",
      "name": "Bao Long Scrap"
    },
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://baolongscrap.vn/search?q={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(websiteData)
      }}
    />
  );
};

export { BlogStructuredData, OrganizationStructuredData, WebsiteStructuredData };