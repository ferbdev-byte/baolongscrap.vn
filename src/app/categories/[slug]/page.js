import BlogLayoutThree from '@/src/components/Blog/BlogLayoutThree';
import Categories from '@/src/components/Blog/Categories';
import GithubSlugger, { slug } from 'github-slugger';
import { notFound } from 'next/navigation';
import { getAllBlogs } from '@/src/utils/getBlogs';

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
    } của Bảo Long Scrap, đơn vị thu mua phế liệu và tiêu hủy tài liệu tại Rạch Giá, An Giang.`,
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

  // Sắp xếp danh mục
  allCategories.sort();

  // Lọc blog theo danh mục
  const blogs = allBlogs.filter(blog => {
    if (!blog.isPublished) return false;
    if (currentSlug === 'all') return true;
    return blog.tags.some(tag => slug(tag) === currentSlug);
  });

  return (
    <article className="mt-12 flex flex-col text-foreground dark:text-foreground">
      {/* Enhanced header with modern design */}
      <div className="px-5 sm:px-10 md:px-24 sxl:px-32 flex flex-col">
        <div className="relative">
          <h1 className="mt-6 font-bold text-3xl md:text-5xl lg:text-6xl bg-gradient-to-r from-primary to-primary-hover bg-clip-text text-transparent">
            {/* the # is decoration: keep it out of the heading text that search and screen readers read */}
            <span aria-hidden="true">#</span>
            {currentSlug === 'all' ? 'Tất cả bài viết' : tagName(allBlogs, currentSlug)}
          </h1>
          <div className="absolute -top-2 -left-2 w-16 h-16 bg-gradient-to-br from-primary/20 to-primary-hover/20 rounded-full blur-xl"></div>
        </div>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
          Khám phá những bài viết chất lượng về{' '}
          {currentSlug === 'all' ? 'tất cả chủ đề' : tagName(allBlogs, currentSlug)} được tuyển chọn
          kỹ lưỡng
        </p>
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 md:gap-12 mt-8 sm:mt-12 md:mt-16 px-5 sm:px-10 md:px-24 sxl:px-32 mb-24">
        {/* Left Sidebar for Categories */}
        <div className="lg:col-span-1">
          <Categories categories={allCategories} currentSlug={currentSlug} />
        </div>

        {/* Right Content for Blog Grid */}
        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
            {blogs.map((blog, index) => (
              <article key={index} className="relative h-full">
                <BlogLayoutThree blog={blog} />
              </article>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
};

export default CategoryPage;
