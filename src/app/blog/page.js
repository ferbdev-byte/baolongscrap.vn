import { getAllBlogs } from '../../utils/getBlogs';
import FeaturedPosts from '../../components/Home/FeaturedPosts';
import RecentPosts from '../../components/Home/RecentPosts';

export const metadata = {
  title: 'Tư Vấn',
  description:
    'Cập nhật những thông tin mới nhất về thị trường phế liệu, môi trường và các kiến thức hữu ích trong lĩnh vực tái chế và bảo vệ môi trường.',
};

export const revalidate = 0; // Disable cache so new posts show up immediately

export default async function BlogPage() {
  const allBlogs = await getAllBlogs();
  // Lọc chỉ lấy bài đã publish
  const publishedBlogs = allBlogs.filter(b => b.isPublished);

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Blog Hero Section */}
      <section className="relative pt-32 lg:pt-40 pb-16 lg:pb-24 px-6 overflow-hidden">
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="bg-white p-10 md:p-14 rounded-[2rem] border border-slate-200 shadow-sm">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 tracking-tight">
              <span className="text-eco-700 uppercase">TƯ VẤN</span>
            </h1>
            <h2 className="text-xl md:text-2xl font-bold text-slate-800 mb-6">
              Tin tức & Kiến thức chuyên ngành
            </h2>
            <p className="text-lg text-slate-600 font-medium mb-8 max-w-2xl mx-auto leading-relaxed">
              Cập nhật những thông tin mới nhất về thị trường phế liệu, môi trường và các kiến thức
              hữu ích trong lĩnh vực tái chế và bảo vệ môi trường.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-bold text-slate-700">
              <span className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-lg border border-slate-100">
                <span className="w-2.5 h-2.5 bg-blue-500 rounded-full"></span>
                <span>{publishedBlogs.length} bài viết</span>
              </span>
              <span className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-lg border border-slate-100">
                <span className="w-2.5 h-2.5 bg-eco-500 rounded-full"></span>
                <span>Cập nhật hàng tuần</span>
              </span>
              <span className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-lg border border-slate-100">
                <span className="w-2.5 h-2.5 bg-orange-500 rounded-full"></span>
                <span>Kiến thức chuyên môn</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      <FeaturedPosts blogs={publishedBlogs} />

      {/* Recent Posts */}
      <RecentPosts blogs={publishedBlogs} />
    </main>
  );
}
