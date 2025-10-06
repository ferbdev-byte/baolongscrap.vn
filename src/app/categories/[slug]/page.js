import { allBlogs } from '@/.contentlayer/generated';
import BlogLayoutThree from '@/src/components/Blog/BlogLayoutThree';
import Categories from '@/src/components/Blog/Categories';
import GithubSlugger, { slug } from 'github-slugger';
import { notFound } from 'next/navigation';

const slugger = new GithubSlugger();

export async function generateStaticParams() {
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

export async function generateMetadata({ params }) {
  return {
    title: `${params.slug.replaceAll('-', ' ')} Blogs`,
    description: `Learn more about ${params.slug === 'all' ? 'web development' : params.slug} through our collection of expert blogs and tutorials`,
  };
}

const CategoryPage = ({ params }) => {
  // Tạo danh sách danh mục
  const allCategories = ['all'];
  allBlogs.forEach(blog => {
    blog.tags.forEach(tag => {
      const slugified = slug(tag);
      if (!allCategories.includes(slugified)) {
        allCategories.push(slugified);
      }
    });
  });

  // Kiểm tra xem params.slug có hợp lệ không
  if (!allCategories.includes(params.slug)) {
    notFound(); // Trả về trang 404 nếu danh mục không tồn tại
  }

  // Sắp xếp danh mục
  allCategories.sort();

  // Lọc blog theo danh mục
  const blogs = allBlogs.filter(blog => {
    if (params.slug === 'all') {
      return true;
    }
    return blog.tags.some(tag => slug(tag) === params.slug);
  });

  return (
    <article className="mt-12 flex flex-col text-dark dark:text-light">
      {/* Enhanced header with modern design */}
      <div className="px-5 sm:px-10 md:px-24 sxl:px-32 flex flex-col">
        <div className="relative">
          <h1 className="mt-6 font-bold text-3xl md:text-5xl lg:text-6xl bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
            #{params.slug === 'all' ? 'Tất cả bài viết' : params.slug.replace(/-/g, ' ')}
          </h1>
          <div className="absolute -top-2 -left-2 w-16 h-16 bg-gradient-to-br from-cyan-400/20 to-blue-500/20 rounded-full blur-xl"></div>
        </div>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl">
          Khám phá những bài viết chất lượng về{' '}
          {params.slug === 'all' ? 'tất cả chủ đề' : params.slug.replace(/-/g, ' ')} được tuyển chọn
          kỹ lưỡng
        </p>
      </div>

      {/* Modern categories section */}
      <Categories categories={allCategories} currentSlug={params.slug} />

      {/* Blog grid with improved spacing */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-8 sm:mt-12 md:mt-16 px-5 sm:px-10 md:px-24 sxl:px-32">
        {blogs.map((blog, index) => (
          <article key={index} className="relative">
            <BlogLayoutThree blog={blog} />
          </article>
        ))}
      </div>
    </article>
  );
};

export default CategoryPage;
