import { getAllBlogs } from '../../utils/getBlogs';
import FeaturedPosts from '../../components/Home/FeaturedPosts';
import RecentPosts from '../../components/Home/RecentPosts';
import { PageStructuredData } from '@/src/components/SEO/StructuredData';

export const metadata = {
  title: 'Tư Vấn Tiêu Hủy Tài Liệu & Phế Liệu',
  alternates: { canonical: '/blog' },
  description:
    'Kiến thức thu mua phế liệu, tiêu hủy tài liệu bảo mật và phá dỡ công trình tại Rạch Giá, An Giang: quy trình, quy định, cách phân loại từ Bảo Long Scrap.',
};

export const revalidate = 300; // Cached 5 min: a change made in tracking reaches the page within that time

export default async function BlogPage() {
  const allBlogs = await getAllBlogs();
  // Lọc chỉ lấy bài đã publish
  const publishedBlogs = allBlogs.filter(b => b.isPublished);

  return (
    // div, not main: the root layout already has the page's one <main>
    <div className="min-h-screen">
      <PageStructuredData
        type="CollectionPage"
        path="/blog"
        name="Tư Vấn Tiêu Hủy Tài Liệu & Phế Liệu | Bảo Long Scrap"
        description={metadata.description}
        crumb="Tư vấn"
      />
      {/* Blog Hero Section */}
      <section className="relative pt-32 lg:pt-40 pb-16 lg:pb-24 px-6 overflow-hidden">
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="bg-card p-10 md:p-14 rounded-[2rem] border border-border shadow-sm">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 tracking-tight">
              <span className="text-primary uppercase">TƯ VẤN</span>
              <span className="sr-only"> thu mua phế liệu và tiêu hủy tài liệu</span>
            </h1>
            <h2 className="text-xl md:text-2xl font-bold text-foreground mb-6">
              Tin tức & Kiến thức chuyên ngành
            </h2>
            <p className="text-lg text-muted-foreground font-medium mb-8 max-w-2xl mx-auto leading-relaxed">
              Cập nhật những thông tin mới nhất về thị trường phế liệu, môi trường và các kiến thức
              hữu ích trong lĩnh vực tái chế và bảo vệ môi trường.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-bold text-foreground/80">
              <span className="flex items-center gap-2 px-4 py-2 bg-muted/60 rounded-lg border border-border">
                <span className="w-2.5 h-2.5 bg-primary rounded-full"></span>
                <span>{publishedBlogs.length} bài viết</span>
              </span>
              <span className="flex items-center gap-2 px-4 py-2 bg-muted/60 rounded-lg border border-border">
                <span className="w-2.5 h-2.5 bg-primary rounded-full"></span>
                <span>Cập nhật hàng tuần</span>
              </span>
              <span className="flex items-center gap-2 px-4 py-2 bg-muted/60 rounded-lg border border-border">
                <span className="w-2.5 h-2.5 bg-cta rounded-full"></span>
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
    </div>
  );
}
