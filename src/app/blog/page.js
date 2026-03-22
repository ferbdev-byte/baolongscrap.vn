import { allBlogs } from '.contentlayer/generated';
import FeaturedPosts from '../../components/Home/FeaturedPosts';
import RecentPosts from '../../components/Home/RecentPosts';

export const metadata = {
  title: 'Tư Vấn',
  description:
    'Cập nhật những thông tin mới nhất về thị trường phế liệu, môi trường và các kiến thức hữu ích trong lĩnh vực tái chế và bảo vệ môi trường.',
};

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Blog Hero Section */}
      <section className="relative py-20 px-6 overflow-hidden">
        {/* Background Animation */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl animate-float animation-delay-300"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="glass-effect-light dark:glass-effect-dark p-12 rounded-3xl border border-blue-200/50 dark:border-blue-800/50">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600 bg-clip-text text-transparent uppercase tracking-wider">
                TƯ VẤN
              </span>
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-slate-700 dark:text-slate-200 mb-6">
              Tin tức & Kiến thức chuyên ngành
            </h2>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 mb-8 max-w-3xl mx-auto">
              Cập nhật những thông tin mới nhất về thị trường phế liệu, môi trường và các kiến thức
              hữu ích trong lĩnh vực tái chế và bảo vệ môi trường.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-600 dark:text-slate-400">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                <span>{allBlogs.length} bài viết</span>
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <span>Cập nhật hàng tuần</span>
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                <span>Kiến thức chuyên môn</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      <FeaturedPosts blogs={allBlogs} />

      {/* Recent Posts */}
      <RecentPosts blogs={allBlogs} />
    </main>
  );
}
