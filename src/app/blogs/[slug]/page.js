import { Fragment } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { format, parseISO } from 'date-fns';
import { slug } from 'github-slugger';
import PostBody from '@/src/components/BlogSite/PostBody';
import PostCards from '@/src/components/BlogSite/PostCards';
import ShareButtons from '@/src/components/Blog/Analytics/ShareButtons';
import ViewCounter from '@/src/components/Blog/Analytics/ViewCounter';
import LikeButton from '@/src/components/Blog/Analytics/LikeButton';
import GoogleReviewButton from '@/src/components/UI/GoogleReviewButton';
import ContactBand from '@/src/components/Site/ContactBand';
import { BlogStructuredData } from '@/src/components/SEO/StructuredData';
import { COMPANY, LOCAL_PAGES } from '@/src/data/localPages';
import { getAllBlogs } from '@/src/utils/getBlogs';
import { absoluteImageUrl, postMetaDescription, postMetaTitle } from '@/src/utils/seoMeta';
import siteMetadata from '@/src/utils/siteMetaData';
import '../../../styles/blog.css';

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

// Formatted here, on the server: the browser never re-renders a date, so it cannot differ after hydration
const day = iso => format(parseISO(iso), 'dd/MM/yyyy');

export default async function BlogPage({ params }) {
  const allBlogs = await getAllBlogs();
  const blog = allBlogs.find(blog => blog._raw.flattenedPath === params.slug);

  if (!blog) {
    notFound();
  }

  const published = day(blog.publishedAt);
  const updated = blog.updatedAt ? day(blog.updatedAt) : published;
  const readingTime = blog.readingTime?.text?.replace('read', 'đọc').replace('min', 'phút');
  const related = relatedPosts(blog, allBlogs);
  const toc = blog.toc.length > 0 && (
    <ol>
      {blog.toc.map(h => (
        <li key={h.slug} className={h.level === 'three' ? 'bv-muc-con' : undefined}>
          <a href={`#${h.slug}`}>{h.text}</a>
        </li>
      ))}
    </ol>
  );

  return (
    <div className="bv">
      <BlogStructuredData blog={blog} />

      <article className="khu bv-bai">
        <header className="bv-dau">
          <nav className="vet" aria-label="Đường dẫn">
            <Link href="/">Trang chủ</Link> / <Link href="/blog">Blog</Link> /{' '}
            <span aria-current="page">{blog.title}</span>
          </nav>
          <h1>{blog.title}</h1>
          <p className="tieu-phu">{blog.description}</p>
          <p className="bv-ngay">
            Đăng ngày <time dateTime={blog.publishedAt}>{published}</time>
            {updated !== published && (
              <>
                , cập nhật <time dateTime={blog.updatedAt}>{updated}</time>
              </>
            )}
            {readingTime && ` · ${readingTime}`}
          </p>
          {/* counts a view (POST /api/blogs/[slug]/view) as on the old page, and shows the total */}
          <div className="bv-xem">
            <ViewCounter slug={params.slug} title={blog.title} />
          </div>
        </header>

        <div className="bv-bia">
          <Image
            src={blog.image.filePath.replace('../public', '')}
            alt={blog.title}
            fill
            priority
            sizes="(max-width: 1520px) 100vw, 1520px"
          />
        </div>

        <div className="bv-than">
          {toc && (
            // one list shown two ways (CSS picks one): beside the text on wide screens, closed above it on small ones
            <nav className="bv-muc" aria-label="Mục lục bài viết">
              <div className="hoi-ds bv-muc-gon">
                <details>
                  <summary>Nội dung chính</summary>
                  {toc}
                </details>
              </div>
              <div className="bv-muc-ben">
                <p>Nội dung chính</p>
                {toc}
              </div>
            </nav>
          )}

          <div className="bv-giay">
            <PostBody blog={blog} />

            {blog.linkToService && (
              <p>
                Cần tiêu hủy tài liệu ở An Giang, kể cả vùng Kiên Giang cũ? Xem trang{' '}
                <Link href="/tieu-huy-tai-lieu-an-giang">
                  tiêu hủy tài liệu bảo mật tại An Giang
                </Link>
                .
              </p>
            )}

            {blog.linkToWaste && (
              <p>
                Bệnh viện, phòng khám ở An Giang, kể cả vùng Kiên Giang cũ, cần thu gom chất thải
                y tế theo hợp đồng? Xem trang{' '}
                <Link href="/thu-gom-chat-thai-y-te-an-giang">
                  thu gom, xử lý chất thải y tế nguy hại tại An Giang
                </Link>
                .
              </p>
            )}

            {blog.tags.length > 0 && (
              <p className="bv-the">
                Chủ đề:{' '}
                {blog.tags.map((tag, i) => (
                  <Fragment key={tag}>
                    {i > 0 && ', '}
                    <Link href={`/categories/${slug(tag)}`}>{tag.replace(/-/g, ' ')}</Link>
                  </Fragment>
                ))}
              </p>
            )}
            <div className="bv-chia">
              <LikeButton slug={params.slug} />
              <ShareButtons slug={params.slug} title={blog.title} description={blog.description} />
            </div>
            <div className="bv-danh-gia">
              <GoogleReviewButton />
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="khu">
          <div className="khu-dau">
            <h2 className="tieu">Bài viết liên quan</h2>
          </div>
          <PostCards posts={related} heading="h3" />
        </section>
      )}

      <section className="khu">
        <div className="khu-dau">
          <h2 className="tieu">Dịch vụ của {COMPANY.name}</h2>
        </div>
        <ul className="dv-ds">
          {LOCAL_PAGES.map(page => (
            <li key={page.slug}>
              <Link href={`/${page.slug}`}>
                <span className="dv-ten">{page.eyebrow}</span>
                <span className="dv-ta">{page.footerLabel}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <ContactBand title="Cần tiêu hủy tài liệu hoặc thu gom chất thải y tế?" />
    </div>
  );
}
