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
        <div className="max-w-7xl mx-auto px-5 md:px-10 mt-12 md:mt-20 mb-16 md:mb-24">
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 items-center">
            {/* Left Column: Information */}
            <div className="lg:col-span-6 flex flex-col justify-center order-2 lg:order-1">
              <div className="mb-6 inline-block">
                <Tag
                  name={blog.tags[0]}
                  link={`/categories/${slug(blog.tags[0])}`}
                  className="px-4 text-xs md:text-sm font-bold uppercase tracking-wider py-1.5"
                />
              </div>
              <h1 className="font-black capitalize text-slate-900 dark:text-white text-3xl md:text-4xl lg:text-5xl leading-tight md:leading-tight mb-6">
                {blog.title}
              </h1>

              <p className="text-lg text-slate-600 dark:text-slate-300 mb-2 font-medium">
                {blog.description}
              </p>

              <BlogDetails blog={blog} slug={params.slug} />
            </div>

            {/* Right Column: Cover Image */}
            <div className="lg:col-span-6 relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl group order-1 lg:order-2 border border-slate-100 dark:border-slate-800">
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent z-10 pointer-events-none" />
              <Image
                src={blog.image.filePath.replace('../public', '')}
                {...(blog.image.blurhashDataUrl
                  ? { placeholder: 'blur', blurDataURL: blog.image.blurhashDataUrl }
                  : {})}
                alt={blog.title}
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </section>
        </div>

        <div className="grid grid-cols-12 gap-y-8 lg:gap-8 sxl:gap-16 mt-8 px-5 md:px-10 max-w-7xl mx-auto">
          <div className="col-span-12  lg:col-span-4">
            <details
              className="border-[1px] border-solid border-dark dark:border-light text-dark dark:text-light rounded-lg p-4 sticky top-6 max-h-[80vh] overflow-hidden overflow-y-auto"
              open
            >
              <summary className="text-lg font-semibold capitalize cursor-pointer">
                Table Of Content
              </summary>
              <ul className="mt-4 font-in text-base">
                {blog.toc.map(heading => {
                  return (
                    <li key={`#${heading.slug}`} className="py-1">
                      <a
                        href={`#${heading.slug}`}
                        data-level={heading.level}
                        className="data-[level=two]:pl-0  data-[level=two]:pt-2
                                       data-[level=two]:border-t border-solid border-dark/40
                                       data-[level=three]:pl-4
                                       sm:data-[level=three]:pl-6
                                       flex items-center justify-start
                                       "
                      >
                        {heading.level === 'three' ? (
                          <span className="flex w-1 h-1 rounded-full bg-dark mr-2">&nbsp;</span>
                        ) : null}

                        <span className="hover:underline">{heading.text}</span>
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
