'use client';
import Head from 'next/head';

export default function DynamicSEO({ 
  title, 
  description, 
  canonicalUrl, 
  ogImage, 
  ogType = 'article',
  publishedTime,
  modifiedTime,
  tags = [],
  author = "Bảo Long Scrap"
}) {
  const siteName = "Bảo Long Scrap";
  const siteUrl = "https://baolongscrap.vn";
  
  const fullTitle = title ? `${title} | ${siteName}` : siteName;
  const ogImageUrl = ogImage || `${siteUrl}/hero-baolongscrap.jpg`;
  const url = canonicalUrl || siteUrl;

  return (
    <>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={description} />
      
      {/* Canonical URL */}
      <link rel="canonical" href={url} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImageUrl} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:locale" content="vi_VN" />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImageUrl} />
      <meta name="twitter:creator" content="@baolongscrap" />
      
      {/* Article specific tags for blog posts */}
      {ogType === 'article' && (
        <>
          <meta property="article:author" content={author} />
          {publishedTime && <meta property="article:published_time" content={publishedTime} />}
          {modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}
          <meta property="article:section" content="Tái chế và Bảo vệ Môi trường" />
          {tags.map((tag) => (
            <meta key={tag} property="article:tag" content={tag} />
          ))}
        </>
      )}
      
      {/* Additional SEO tags */}
      <meta name="robots" content="index, follow" />
      <meta name="author" content={author} />
      <meta name="publisher" content={siteName} />
      
      {/* Schema.org for Google */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": ogType === 'article' ? "BlogPosting" : "WebPage",
            "headline": title,
            "description": description,
            "image": ogImageUrl,
            "url": url,
            "datePublished": publishedTime,
            "dateModified": modifiedTime || publishedTime,
            "author": {
              "@type": "Organization",
              "name": author,
              "url": siteUrl
            },
            "publisher": {
              "@type": "Organization",
              "name": siteName,
              "logo": {
                "@type": "ImageObject",
                "url": `${siteUrl}/logo-baolongscrap.png`
              }
            },
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": url
            }
          })
        }}
      />
    </>
  );
}