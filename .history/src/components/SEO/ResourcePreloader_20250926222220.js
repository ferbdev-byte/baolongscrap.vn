// Component để preload critical resources
import Head from 'next/head';

const ResourcePreloader = ({ 
  heroImage = null, 
  criticalFonts = ['Inter', 'Manrope'],
  criticalCSS = null,
  priorityImages = []
}) => {
  return (
    <Head>
      {/* Preload critical fonts */}
      {criticalFonts.includes('Inter') && (
        <link
          rel="preload"
          href="/_next/static/css/fonts/inter-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      )}
      
      {criticalFonts.includes('Manrope') && (
        <link
          rel="preload" 
          href="/_next/static/css/fonts/manrope-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      )}

      {/* Preload hero image if specified */}
      {heroImage && (
        <link
          rel="preload"
          href={heroImage}
          as="image"
          type="image/jpeg"
        />
      )}

      {/* Preload priority images */}
      {priorityImages.map((img, index) => (
        <link
          key={index}
          rel="preload"
          href={img.src}
          as="image"
          type={img.type || "image/jpeg"}
        />
      ))}

      {/* Preconnect to external domains */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      
      {/* DNS prefetch for external resources */}
      <link rel="dns-prefetch" href="https://www.google-analytics.com" />
      <link rel="dns-prefetch" href="https://vitals.vercel-analytics.com" />
      
      {/* Preload critical CSS if specified */}
      {criticalCSS && (
        <link
          rel="preload"
          href={criticalCSS}
          as="style"
          onLoad="this.onload=null;this.rel='stylesheet'"
        />
      )}
    </Head>
  );
};

export default ResourcePreloader;