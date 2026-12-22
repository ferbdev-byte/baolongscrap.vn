import Link from 'next/link';
import GithubSlugger, { slug } from 'github-slugger';
import { notFound } from 'next/navigation';
import PostCards from '@/src/components/BlogSite/PostCards';
import TopicNav from '@/src/components/BlogSite/TopicNav';
import ContactBand from '@/src/components/Site/ContactBand';
import Hero from '@/src/components/Site/Hero';
import { sortBlogs } from '@/src/utils';
import { getAllBlogs } from '@/src/utils/getBlogs';
import '../../../styles/blog.css';

const slugger = new GithubSlugger();

export async function generateStaticParams() {
  const allBlogs = await getAllBlogs();
  const categories = [];
  const paths = [{ slug: 'all' }];

  allBlogs.map(blog => {
    if (blog.isPublished) {
      blog.tags.map(tag => {
        let slugified = slugger.slug(tag);
        if (!categories.includes(slugified)) {
          categories.push(slugified);
          paths.push({ slug: slugified });
        }
      });
    }
  });

  return paths;
}

export const revalidate = 300; // Cached 5 min: a change made in tracking reaches the page within that time
export const dynamicParams = true;

// The tag as written on the posts (with diacritics), not the slug
const tagName = (allBlogs, currentSlug) =>
  allBlogs.flatMap(blog => blog.tags || []).find(t => slug(t) === currentSlug) ||
  currentSlug.replaceAll('-', ' ');

export async function generateMetadata({ params }) {
  const currentSlug = decodeURIComponent(params.slug);
  const allBlogs = await getAllBlogs();
  const tag = tagName(allBlogs, currentSlug);
  return {
    title: currentSlug === 'all' ? 'Tất Cả Bài Viết' : `Chủ Đề: ${tag}`,
    description: `${
      currentSlug === 'all'
        ? 'Tất cả bài viết'
        : `${allBlogs.filter(blog => (blog.tags || []).some(t => slug(t) === currentSlug)).length} bài viết về ${tag}`
    } của Bảo Long Scrap, đơn vị tiêu hủy tài liệu và thu gom chất thải y tế tại Rạch Giá, An Giang.`,
    alternates: { canonical: `/categories/${params.slug}` },
    // Tag pages are short lists of links: keep them out of the index, let crawlers follow to the posts
    robots: { index: false, follow: true },
  };
}

const CategoryPage = async ({ params }) => {
  const currentSlug = decodeURIComponent(params.slug);
  const allBlogs = await getAllBlogs();

  // Tạo danh sách danh mục
  const allCategories = ['all'];
  allBlogs.forEach(blog => {
    if (blog.isPublished && blog.tags) {
      blog.tags.forEach(tag => {
        const slugified = slug(tag);
        // Bỏ qua tag "all" bị trùng
        if (slugified !== 'all' && !allCategories.includes(slugified)) {
          allCategories.push(slugified);
        }
      });
    }
  });

  // Kiểm tra xem slug có hợp lệ không (đã decode)
  if (!allCategories.includes(currentSlug)) {
    notFound(); // Trả về trang 404 nếu danh mục không tồn tại
  }

  // Lọc blog theo danh mục
  const blogs = allBlogs.filter(blog => {
    if (!blog.isPublished) return false;
    if (currentSlug === 'all') return true;
    return blog.tags.some(tag => slug(tag) === currentSlug);
  });

  const all = currentSlug === 'all';
  const name = all ? 'Tất cả bài viết' : tagName(allBlogs, currentSlug).replace(/-/g, ' ');

  return (
    // div, not main: the root layout already has the page's one <main>
    <div className="bv">
      <Hero
        title={all ? name : `Chủ đề: ${name}`}
        lead={`${blogs.length} bài viết${all ? '' : ` về ${name}`}, bài mới nhất trước.`}
        crumbs={
          <nav className="vet" aria-label="Đường dẫn">
            <Link href="/">Trang chủ</Link> / <Link href="/blog">Blog</Link> /{' '}
            <span aria-current="page">{name}</span>
          </nav>
        }
      >
        <p className="ten-lon mot-dong" aria-hidden="true">
          <span>Chủ</span> <span>đề</span>
        </p>
      </Hero>

      <section className="khu">
        <TopicNav posts={allBlogs} current={currentSlug} />
        <PostCards posts={sortBlogs(blogs)} priority />
      </section>

      <ContactBand />
    </div>
  );
};

export default CategoryPage;
