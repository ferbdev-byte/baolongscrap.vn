import RenderMdx from '@/src/components/Blog/RenderMdx';
import ArticleToc from '@/src/components/Blog/ArticleToc';
import BlogCard from '@/src/components/Blog/BlogCard';
import ViewCounter from '@/src/components/Blog/Analytics/ViewCounter';
import LikeButton from '@/src/components/Blog/Analytics/LikeButton';
import ShareButtons from '@/src/components/Blog/Analytics/ShareButtons';
import { Reveal, RevealItem } from '@/src/components/UI/Reveal';
import IconTile from '@/src/components/UI/IconTile';
import GoogleReviewButton from '@/src/components/UI/GoogleReviewButton';
import siteMetadata from '@/src/utils/siteMetaData';
import { BlogStructuredData } from '@/src/components/SEO/StructuredData';
import { LOCAL_PAGES } from '@/src/data/localPages';
import ScrollProgressIndicator from '@/src/components/UI/ScrollProgressIndicator';
import { getAllBlogs } from '@/src/utils/getBlogs';
import { absoluteImageUrl, postMetaDescription, postMetaTitle } from '@/src/utils/seoMeta';
import LivingPhoto from '@/src/components/Three/LivingPhotoLazy';
import Link from 'next/link';
import { format, parseISO } from 'date-fns';
import { CalendarDays, ChevronRight, Clock, Eye, ListTree, Phone, Recycle } from 'lucide-react';

import { slug } from 'github-slugger';
import Image from 'next/image';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  const allBlogs = await getAllBlogs();
  return allBlogs.map(blog => ({ slug: blog._raw.flattenedPath }));
}

export const revalidate = 300; // Cached 5 min: a change made in tracking reaches the page within that time
export const dynamicParams = true;

export async function generateMetadata({ params }) {
  const allBlogs = await getAllBlogs();
  const blog = allBlogs.find(blog => blog._raw.flattenedPath === params.slug);
  // Throwing here, before the page streams, gives a real 404 status instead of a 200 'not found' page
  if (!blog) notFound();

  const publishedAt = new Date(blog.publishedAt).toISOString();
  const modifiedAt = new Date(blog.updatedAt || blog.publishedAt).toISOString();

  const ogImages = [
    {
      url:
        absoluteImageUrl(blog.image?.filePath, siteMetadata.siteUrl) ||
        absoluteImageUrl(siteMetadata.socialBanner, siteMetadata.siteUrl),
    },
  ];

  const authors = blog?.author ? [blog.author] : siteMetadata.author;

  return {
    title: postMetaTitle(blog.title),
    description: postMetaDescription(blog.description),
    alternates: { canonical: blog.url },
    openGraph: {
      title: blog.title,
      description: blog.description,
      url: siteMetadata.siteUrl + blog.url,
      siteName: 'Bảo Long Scrap',
      locale: 'vi_VN',
      type: 'article',
      publishedTime: publishedAt,
      modifiedTime: modifiedAt,
      section: 'Tái chế và Bảo vệ Môi trường',
      tags: blog.tags,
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

// Posts sharing the most tags first, newest as tie-break
function relatedPosts(blog, allBlogs, count = 3) {
  return allBlogs
    .filter(b => b.isPublished && b._id !== blog._id)
    .map(b => ({ b, shared: b.tags.filter(t => blog.tags.includes(t)).length }))
    .sort((x, y) => y.shared - x.shared || new Date(y.b.publishedAt) - new Date(x.b.publishedAt))
    .slice(0, count)
    .map(({ b }) => b);
}

export default async function BlogPage({ params }) {
  const allBlogs = await getAllBlogs();
  const blog = allBlogs.find(blog => blog._raw.flattenedPath === params.slug);

  if (!blog) {
    notFound();
  }

  const coverSrc = blog.image.filePath.replace('../public', '');
  const readingTime =
    blog.readingTime?.text?.replace('read', 'đọc').replace('min', 'phút') || '3 phút đọc';
  const primaryTag = blog.tags[0];
  const related = relatedPosts(blog, allBlogs);

  return (
    <>
      <ScrollProgressIndicator />

      <BlogStructuredData blog={blog} />

      <article className="relative pb-24">
        <div className="grid-overlay pointer-events-none absolute inset-x-0 top-0 h-[42rem]" />

        {/* Header */}
        <header className="relative mx-auto max-w-4xl px-4 pt-10 text-center sm:px-6 lg:pt-16">
          {/* Shown from the server, no JS fade-in: the title and cover are what the visitor waits for (LCP) */}
          <div>
            <nav
              aria-label="Breadcrumb"
              className="mb-8 flex items-center justify-center gap-1.5 text-xs text-muted-foreground"
            >
              <Link href="/" className="transition-colors hover:text-primary">
                Trang chủ
              </Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <Link href="/blog" className="transition-colors hover:text-primary">
                Blog
              </Link>
              {primaryTag && (
                <>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <Link
                    href={`/categories/${slug(primaryTag)}`}
                    className="capitalize transition-colors hover:text-primary"
                  >
                    {primaryTag}
                  </Link>
                </>
              )}
            </nav>

            {primaryTag && (
              <Link href={`/categories/${slug(primaryTag)}`} className="eyebrow mb-6">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                {primaryTag}
              </Link>
            )}

            <h1 className="font-jakarta text-4xl font-extrabold leading-[1.08] tracking-[-0.035em] text-foreground md:text-5xl lg:text-6xl">
              {blog.title}
            </h1>

            <p className="lead mx-auto mt-6 max-w-2xl">{blog.description}</p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-sm">
              <span className="glass inline-flex items-center gap-2 !rounded-full py-1.5 pl-1.5 pr-4">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {(blog.author || 'A').charAt(0).toUpperCase()}
                </span>
                <span className="font-semibold text-foreground">{blog.author || 'Admin'}</span>
              </span>
              <span className="glass inline-flex items-center gap-2 !rounded-full px-4 py-2 text-muted-foreground">
                <CalendarDays
                  className="h-4 w-4 text-primary"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <time dateTime={blog.publishedAt} className="font-mono text-xs">
                  {format(parseISO(blog.publishedAt), 'dd/MM/yyyy')}
                </time>
              </span>
              <span className="glass inline-flex items-center gap-2 !rounded-full px-4 py-2 text-muted-foreground">
                <Clock className="h-4 w-4 text-primary" strokeWidth={1.75} aria-hidden="true" />
                {readingTime}
              </span>
              <span className="glass inline-flex items-center gap-2 !rounded-full px-4 py-2 text-muted-foreground">
                <Eye className="h-4 w-4 text-primary" strokeWidth={1.75} aria-hidden="true" />
                <ViewCounter slug={params.slug} title={blog.title} />
              </span>
            </div>
          </div>
        </header>

        {/* Cover */}
        <div className="relative mx-auto mt-12 max-w-6xl px-4 sm:px-6 lg:mt-16">
          <div className="absolute -inset-x-2 -inset-y-6 -z-10 rounded-[3rem] bg-gradient-to-tr from-primary/25 via-transparent to-[hsl(var(--neon-2)/0.2)] blur-3xl" />
          <div className="glass p-2">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[calc(var(--radius)-0.5rem)] md:aspect-[21/9]">
              <Image
                src={coverSrc}
                {...(blog.image.blurhashDataUrl
                  ? { placeholder: 'blur', blurDataURL: blog.image.blurhashDataUrl }
                  : {})}
                alt={blog.title}
                fill
                className="object-cover object-center"
                priority
                sizes="(min-width: 1152px) 1152px, 100vw"
              />
              <LivingPhoto src={coverSrc} />
            </div>
          </div>
        </div>

        {/* Body: share rail | content | table of contents */}
        <div className="mx-auto mt-14 grid max-w-7xl gap-10 px-4 sm:px-6 lg:mt-20 lg:grid-cols-[3.5rem_minmax(0,1fr)_17rem] lg:px-8 xl:gap-14">
          <aside className="hidden lg:block">
            <div className="sticky top-32">
              <ShareButtons
                slug={params.slug}
                title={blog.title}
                description={blog.description}
                vertical
              />
            </div>
          </aside>

          <div className="min-w-0">
            {blog.toc.length > 0 && (
              <details className="glass group mb-10 p-5 lg:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
                  <span className="flex items-center gap-2">
                    <ListTree className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    Nội dung chính
                  </span>
                  <ChevronRight
                    className="h-4 w-4 transition-transform group-open:rotate-90"
                    aria-hidden="true"
                  />
                </summary>
                <ol className="mt-4 space-y-2 text-sm">
                  {blog.toc.map(h => (
                    <li key={h.slug} className={h.level === 'three' ? 'pl-4' : ''}>
                      <a href={`#${h.slug}`} className="text-muted-foreground hover:text-primary">
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </details>
            )}

            {/* Reading surface: keeps the 3D background from fighting the text */}
            <div className="mx-auto max-w-[72ch] rounded-[var(--radius)] border border-white/5 bg-background/80 px-5 py-10 backdrop-blur-md sm:px-10 md:py-14">
              <RenderMdx blog={blog} />

              {/* Tags + actions */}
              <div className="mt-16 space-y-6 border-t border-white/10 pt-8">
                {blog.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {blog.tags.map(tag => (
                      <Link
                        key={tag}
                        href={`/categories/${slug(tag)}`}
                        className="rounded-full border border-white/10 px-3 py-1.5 text-sm capitalize text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary"
                      >
                        #{tag}
                      </Link>
                    ))}
                  </div>
                )}
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <LikeButton slug={params.slug} />
                  <div className="lg:hidden">
                    <ShareButtons
                      slug={params.slug}
                      title={blog.title}
                      description={blog.description}
                    />
                  </div>
                </div>
              </div>

              {/* Author */}
              <div className="glass mt-10 flex items-center gap-5 p-6">
                <span className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-primary text-xl font-bold text-primary-foreground shadow-[var(--glow)]">
                  {(blog.author || 'A').charAt(0).toUpperCase()}
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
                    Tác giả
                  </p>
                  <p className="text-lg font-bold text-foreground">{blog.author || 'Admin'}</p>
                  <p className="text-sm text-muted-foreground">
                    Bảo Long Scrap · Thu mua phế liệu & tiêu hủy tài liệu tại An Giang
                  </p>
                </div>
              </div>
              <GoogleReviewButton className="mt-6" />
            </div>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-32 max-h-[calc(100vh-9rem)] overflow-y-auto">
              <ArticleToc toc={blog.toc} />
            </div>
          </aside>
        </div>

        {/* CTA */}
        <section className="mx-auto mt-24 max-w-5xl px-4 sm:px-6">
          <Reveal className="glass relative overflow-hidden px-6 py-12 md:flex md:items-center md:justify-between md:gap-10 md:px-12">
            <div className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-primary/30 blur-[90px]" />
            <div className="relative flex items-start gap-5">
              <IconTile icon={Recycle} size="lg" solid className="animate-float" />
              <div>
                <h2 className="font-jakarta text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                  Cần bán phế liệu hoặc tiêu hủy tài liệu?
                </h2>
                <p className="mt-2 text-muted-foreground">
                  Liên hệ ngay để được tư vấn miễn phí và nhận báo giá tốt nhất.
                </p>
                <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
                  {LOCAL_PAGES.map(page => (
                    <Link
                      key={page.slug}
                      href={`/${page.slug}`}
                      className="text-primary underline-offset-4 hover:underline"
                    >
                      {page.footerLabel}
                    </Link>
                  ))}
                </p>
              </div>
            </div>
            <a
              href="tel:0876789252"
              className="btn btn-cta btn-lg relative mt-6 w-full md:mt-0 md:w-auto"
            >
              <Phone className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              087.678.9252
            </a>
          </Reveal>
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mb-10 flex items-end justify-between gap-4">
              <h2 className="heading-lg !text-3xl md:!text-4xl">
                Bài viết <span className="text-gradient">liên quan</span>
              </h2>
              <Link href="/blog" className="btn btn-outline hidden sm:inline-flex">
                Tất cả bài viết
              </Link>
            </Reveal>
            <Reveal stagger className="grid gap-6 md:grid-cols-3">
              {related.map(post => (
                <RevealItem key={post._id}>
                  <BlogCard blog={post} />
                </RevealItem>
              ))}
            </Reveal>
          </section>
        )}
      </article>
    </>
  );
}
