import Link from 'next/link';
import PostCards from '@/src/components/BlogSite/PostCards';
import TopicNav from '@/src/components/BlogSite/TopicNav';
import { PageStructuredData } from '@/src/components/SEO/StructuredData';
import ContactBand from '@/src/components/Site/ContactBand';
import Hero from '@/src/components/Site/Hero';
import { sortBlogs } from '@/src/utils';
import { getAllBlogs } from '@/src/utils/getBlogs';
import '../../styles/blog.css';

export const metadata = {
  title: 'Tư vấn tiêu hủy tài liệu và phế liệu',
  alternates: { canonical: '/blog' },
  description:
    'Kiến thức thu mua phế liệu, tiêu hủy tài liệu bảo mật và phá dỡ công trình tại Rạch Giá, An Giang: quy trình, quy định, cách phân loại từ Bảo Long Scrap.',
};

export const revalidate = 300; // Cached 5 min: a change made in tracking reaches the page within that time

export default async function BlogPage() {
  const allBlogs = await getAllBlogs();
  // Only published posts, newest first
  const posts = sortBlogs(allBlogs.filter(b => b.isPublished));

  return (
    // div, not main: the root layout already has the page's one <main>
    <div className="bv">
      <PageStructuredData
        type="CollectionPage"
        path="/blog"
        name="Tư vấn tiêu hủy tài liệu và phế liệu | Bảo Long Scrap"
        description={metadata.description}
        crumb="Tư vấn"
      />
      <Hero
        title="Tư vấn thu mua phế liệu và tiêu hủy tài liệu"
        lead="Bài viết về thu mua phế liệu, tiêu hủy tài liệu và phá dỡ công trình: quy trình, quy định, cách phân loại."
        crumbs={
          <nav className="vet" aria-label="Đường dẫn">
            <Link href="/">Trang chủ</Link> / <span aria-current="page">Tư vấn</span>
          </nav>
        }
      >
        <p className="ten-lon mot-dong" aria-hidden="true">
          <span>Tư</span> <span>vấn</span>
        </p>
      </Hero>

      <section className="khu">
        <TopicNav posts={allBlogs} current="all" />
        <PostCards posts={posts} priority />
      </section>

      <ContactBand />
    </div>
  );
}
