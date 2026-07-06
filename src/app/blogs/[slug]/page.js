import BlogDetails from '@/src/components/Blog/BlogDetails';
import RenderMdx from '@/src/components/Blog/RenderMdx';
import Tag from '@/src/components/Elements/Tag';
import siteMetadata from '@/src/utils/siteMetaData';
import { BlogStructuredData } from '@/src/components/SEO/StructuredData';
import DynamicSEO from '@/src/components/SEO/DynamicSEO';
import ScrollProgressIndicator from '@/src/components/UI/ScrollProgressIndicator';
import { getAllBlogs } from '@/src/utils/getBlogs';
import dynamic from 'next/dynamic';

const CommentSection = dynamic(() => import('@/src/components/Blog/Analytics/CommentSection'), {
  loading: () => <div className="mt-8 p-6 bg-slate-50 rounded-xl h-64 animate-pulse"></div>,
});
import { slug } from 'github-slugger';
import Image from 'next/image';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  const allBlogs = await getAllBlogs();
  return allBlogs.map(blog => ({ slug: blog._raw.flattenedPath }));
}

export const revalidate = 0; // Disable cache so new posts can be resolved
export const dynamicParams = true;

export async function generateMetadata({ params }) {
  const allBlogs = await getAllBlogs();
  const blog = allBlogs.find(blog => blog._raw.flattenedPath === params.slug);
  if (!blog) {
    return;
  }

  const publishedAt = new Date(blog.publishedAt).toISOString();
  const modifiedAt = new Date(blog.updatedAt || blog.publishedAt).toISOString();

  let imageList = [siteMetadata.socialBanner];
  if (blog.image) {
    imageList =
      typeof blog.image.filePath === 'string'
        ? [siteMetadata.siteUrl + blog.image.filePath.replace('../public', '')]
        : blog.image;
  }
  const ogImages = imageList.map(img => {
    return { url: img.includes('http') ? img : siteMetadata.siteUrl + img };
  });

  const authors = blog?.author ? [blog.author] : siteMetadata.author;

  return {
    title: blog.title,
    description: blog.description,
    openGraph: {
      title: blog.title,
      description: blog.description,
      url: siteMetadata.siteUrl + blog.url,
      siteName: siteMetadata.title,
      locale: 'en_US',
      type: 'article',
      publishedTime: publishedAt,
      modifiedTime: modifiedAt,
      images: ogImages,
      authors: authors.length > 0 ? authors : [siteMetadata.author],
    },
    twitter: {
      card: 'summary_large_image',
      title: blog.title,
      description: blog.description,
      images: ogImages,
    },
  };
}

export default async function BlogPage({ params }) {
  const allBlogs = await getAllBlogs();
  const blog = allBlogs.find(blog => blog._raw.flattenedPath === params.slug);

  if (!blog) {
    notFound();
  }

  let imageList = [siteMetadata.socialBanner];
  if (blog.image) {
    imageList =
      typeof blog.image.filePath === 'string'
        ? [siteMetadata.siteUrl + blog.image.filePath.replace('../public', '')]
        : blog.image;
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: blog.title,
    description: blog.description,
    image: imageList,
    datePublished: new Date(blog.publishedAt).toISOString(),
    dateModified: new Date(blog.updatedAt || blog.publishedAt).toISOString(),
    author: [
      {
        '@type': 'Person',
        name: blog?.author ? [blog.author] : siteMetadata.author,
        url: siteMetadata.twitter,
      },
    ],
  };

  return (
    <>
      {/* Scroll Progress Indicator cho blog posts */}
      <ScrollProgressIndicator />

      {/* Enhanced SEO with Open Graph */}
      <DynamicSEO
        title={blog.title}
        description={blog.description}
        canonicalUrl={siteMetadata.siteUrl + blog.url}
        ogImage={
          typeof blog.image.filePath === 'string'
            ? siteMetadata.siteUrl + blog.image.filePath.replace('../public', '')
            : blog.image.filePath
        }
        ogType="article"
        publishedTime={new Date(blog.publishedAt).toISOString()}
        modifiedTime={new Date(blog.updatedAt || blog.publishedAt).toISOString()}
        tags={blog.tags}
        author={blog?.author || siteMetadata.author}
      />

      {/* Enhanced Structured Data for better SEO */}
      <BlogStructuredData blog={blog} />

      <article>
        {/* Full-width Hero Banner */}
        <div className="relative w-full min-h-[60vh] lg:min-h-[70vh] flex items-center justify-center overflow-hidden mb-16 md:mb-24">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src={blog.image.filePath.replace('../public', '')}
              {...(blog.image.blurhashDataUrl
                ? { placeholder: 'blur', blurDataURL: blog.image.blurhashDataUrl }
                : {})}
              alt={blog.title}
              fill
              className="object-cover object-center scale-105"
              priority
              sizes="100vw"
            />
            {/* Dark overlays to hide AI flaws and ensure text readability */}
            <div className="absolute inset-0 bg-slate-900/60 dark:bg-slate-900/80 backdrop-blur-[6px] mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-t from-light via-transparent to-slate-900/40 dark:from-dark" />
          </div>

          {/* Foreground Content */}
          <div className="relative z-10 w-full max-w-5xl mx-auto px-5 md:px-10 flex flex-col items-center text-center pt-24 pb-16">
            <div className="mb-6 lg:mb-8 inline-block">
              <Tag
                name={blog.tags[0]}
                link={`/categories/${slug(blog.tags[0])}`}
                className="px-6 text-xs md:text-sm font-bold uppercase tracking-wider py-2 bg-white/20 text-white backdrop-blur-md border border-white/30 hover:bg-white/30 hover:border-white/50 shadow-lg transition-all"
              />
            </div>
            <h1 className="font-extrabold text-white text-3xl md:text-5xl lg:text-[4rem] leading-[1.2] lg:leading-[1.15] tracking-tight mb-6 lg:mb-8 drop-shadow-xl max-w-4xl">
              {blog.title}
            </h1>

            <p className="text-lg md:text-xl lg:text-2xl text-slate-100 mb-8 lg:mb-10 font-medium leading-relaxed max-w-3xl drop-shadow-md">
              {blog.description}
            </p>

            <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl rounded-3xl px-6 md:px-10 py-5 border border-white/50 dark:border-slate-800 shadow-2xl inline-block transform hover:-translate-y-1 transition-transform duration-300">
              <BlogDetails blog={blog} slug={params.slug} />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-y-12 lg:gap-12 xl:gap-16 mt-8 px-5 md:px-10 max-w-7xl mx-auto">
          <div className="col-span-12 lg:col-span-4 relative">
            <details
              className="bg-slate-50/80 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300 rounded-3xl p-6 lg:p-8 shadow-sm sticky top-24 max-h-[80vh] overflow-hidden overflow-y-auto [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-slate-200 dark:[&::-webkit-scrollbar-thumb]:bg-slate-700 [&::-webkit-scrollbar-thumb]:rounded-full transition-all"
              open
            >
              <summary className="text-lg lg:text-xl font-extrabold cursor-pointer mb-2 text-slate-900 dark:text-white pb-4 border-b border-slate-200 dark:border-slate-800/60 list-none flex items-center justify-between">
                <span>Nội dung chính</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-slate-400"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </summary>
              <ul className="mt-4 font-in text-sm lg:text-base">
                {blog.toc.map(heading => {
                  return (
                    <li key={`#${heading.slug}`} className="py-1.5">
                      <a
                        href={`#${heading.slug}`}
                        data-level={heading.level}
                        className="data-[level=two]:pl-0 data-[level=two]:pt-3 data-[level=two]:mt-2
                                   data-[level=two]:border-t border-dashed border-slate-200 dark:border-slate-800
                                   data-[level=three]:pl-4
                                   sm:data-[level=three]:pl-6
                                   flex items-start justify-start text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
                      >
                        {heading.level === 'three' ? (
                          <span className="flex w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600 mr-3 mt-2 shrink-0">
                            &nbsp;
                          </span>
                        ) : null}

                        <span className="leading-snug">{heading.text}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </details>
          </div>
          <RenderMdx blog={blog} />
        </div>

        {/* Comment Section */}
        <CommentSection slug={params.slug} />
      </article>
    </>
  );
}
