import { getAllBlogs } from '../utils/getBlogs';
import Head from 'next/head';
import businessData from '../data/businessData.json';
import OptimizedImage from '../components/Shared/OptimizedImage';
import Link from 'next/link';
import ModernHeroSection from '../components/sections/ModernHeroSection';
import { Reveal, RevealItem } from '../components/UI/Reveal';
import Tilt3D from '../components/UI/Tilt3D';
import dynamic from 'next/dynamic';

// Canonical is set per page: a root-layout canonical would point every route at the home page
export const metadata = { alternates: { canonical: '/' } };

const BlogCard = dynamic(() => import('../components/Blog/BlogCard'), {
  loading: () => <div className="h-[400px] bg-muted rounded-2xl animate-pulse"></div>,
  ssr: true,
});

const ModernContactSection = dynamic(() => import('../components/sections/ModernContactSection'), {
  loading: () => <div className="h-[400px] bg-muted animate-pulse"></div>,
  ssr: true,
});

import { ArrowUpRight, BookOpen, FileLock2, Hammer, Phone, Recycle } from 'lucide-react';
import IconTile from '../components/UI/IconTile';
import { LOCAL_PAGES } from '../data/localPages';

// One icon per local service page, in the order of LOCAL_PAGES
const SERVICE_ICONS = [Recycle, FileLock2, Hammer];

const PARTNERS = [
  { name: 'BV ĐA KHOA AN GIANG', logo: '/blogs/dakhoalogo.png' },
  { name: 'MM MEGA MARKET', logo: '/blogs/logo-mm-mega-mart-compressed.png' },
  { name: 'BIA SÀI GÒN KG', logo: '/blogs/biasaigonkiengianglogo.png' },
  { name: 'BV Y HỌC CỔ TRUYỀN', logo: '/blogs/benhvienyhoccotruyen.png' },
  { name: 'BV SẢN NHI KG', logo: '/blogs/sannhilogo.png' },
  { name: 'BV HÒA BÌNH RẠCH GIÁ', logo: '/blogs/hoabinhrachgia.png' },
  { name: 'BV UNG BƯỚU KG', logo: '/blogs/ungbuoulogo.png' },
  { name: 'Y DƯỢC CỔ TRUYỀN KG', logo: '/blogs/yduoccotruyenkg.png' },
];

export const revalidate = 300; // Cached 5 min: a change made in tracking reaches the page within that time

export default async function Home() {
  const allBlogs = await getAllBlogs();
  const latestBlogs = [...allBlogs]
    .sort((a, b) =>
      new Date(b.publishedAt || b.date || 0) < new Date(a.publishedAt || a.date || 0) ? -1 : 1
    )
    .slice(0, 3);

  return (
    <>
      <script
        id="json-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessData) }}
      />

      <main className="min-h-screen">
        <ModernHeroSection />

        {/* Trusted partners: infinite glass marquee */}
        <section className="relative border-y border-white/10 py-14 md:py-16">
          <Reveal className="mx-auto mb-10 max-w-7xl px-4 text-center">
            <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Đối tác tin cậy của các doanh nghiệp hàng đầu
            </h2>
          </Reveal>

          <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
            <ul className="marquee">
              {[...PARTNERS, ...PARTNERS].map((partner, index) => (
                <Tilt3D
                  as="li"
                  max={12}
                  key={index}
                  aria-hidden={index >= PARTNERS.length ? 'true' : undefined}
                  className="glass group flex w-56 flex-shrink-0 flex-col items-center gap-4 px-6 py-6"
                >
                  <div className="flex h-16 w-full items-center justify-center rounded-2xl bg-white/90 p-2 transition-colors duration-500 group-hover:bg-white">
                    <OptimizedImage
                      src={partner.logo}
                      alt={index >= PARTNERS.length ? '' : partner.name}
                      width={120}
                      height={60}
                      className="max-h-full object-contain opacity-80 grayscale transition-all duration-500 group-hover:opacity-100 group-hover:grayscale-0"
                    />
                  </div>
                  <p className="text-center text-[11px] font-semibold uppercase leading-tight tracking-widest text-muted-foreground transition-colors group-hover:text-primary">
                    {partner.name}
                  </p>
                </Tilt3D>
              ))}
            </ul>
          </div>
        </section>

        {/* Services: body links from the home page to each local service page */}
        <section className="section">
          <div className="mx-auto max-w-7xl">
            <Reveal className="mb-14 max-w-2xl space-y-5 md:mb-16">
              <span className="eyebrow">
                <Recycle className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                Dịch vụ
              </span>
              <h2 className="heading-lg">
                Dịch vụ tại <span className="text-gradient">Rạch Giá, An Giang</span>
              </h2>
              <p className="lead">
                Thu gom tận nơi, báo giá miễn phí cho hộ kinh doanh, cơ quan và doanh nghiệp tại An
                Giang, kể cả khu vực Kiên Giang cũ.
              </p>
            </Reveal>

            <Reveal stagger className="grid gap-6 md:grid-cols-3">
              {LOCAL_PAGES.map((page, index) => (
                <RevealItem key={page.slug}>
                  <Link
                    href={`/${page.slug}`}
                    className="glass group flex h-full flex-col gap-5 p-7 transition-colors hover:border-primary/50"
                  >
                    <IconTile icon={SERVICE_ICONS.at(index) ?? Recycle} />
                    <h3 className="font-jakarta text-xl font-bold tracking-tight text-foreground">
                      {page.h1}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{page.lead}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                      Xem dịch vụ {page.serviceName.toLowerCase()}
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </RevealItem>
              ))}
            </Reveal>
          </div>
        </section>

        {/* Latest posts */}
        <section className="section">
          <div className="mx-auto max-w-7xl">
            <Reveal className="mb-14 flex flex-col items-start justify-between gap-6 md:mb-16 md:flex-row md:items-end">
              <div className="max-w-2xl space-y-5">
                <span className="eyebrow">
                  <BookOpen className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  Blog
                </span>
                <h2 className="heading-lg">
                  Tin tức & <span className="text-gradient">Kiến thức</span>
                </h2>
                <p className="lead">
                  Cập nhật những thông tin mới nhất về thị trường phế liệu và môi trường
                </p>
              </div>
              <Link href="/blog" className="btn btn-outline group">
                Xem tất cả bài viết
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>
            </Reveal>

            <Reveal stagger className="grid gap-6 md:grid-cols-3">
              {latestBlogs.map((blog, index) => (
                <RevealItem key={blog._id || index}>
                  <BlogCard blog={blog} index={index} />
                </RevealItem>
              ))}
            </Reveal>
          </div>
        </section>

        <ModernContactSection />

        {/* Final CTA */}
        <section className="section">
          <Reveal className="glass relative mx-auto max-w-6xl overflow-hidden px-6 py-16 text-center md:px-16 md:py-24">
            <div className="grid-overlay pointer-events-none absolute inset-0" />
            <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/40 blur-[100px]" />

            <div className="relative mx-auto max-w-3xl space-y-8">
              <IconTile icon={Recycle} size="lg" solid className="mx-auto animate-float" />
              <h2 className="heading-lg md:text-6xl">
                Sẵn sàng <span className="text-gradient glow-text">hợp tác</span> với chúng tôi?
              </h2>
              <p className="lead">
                Liên hệ ngay để được tư vấn miễn phí và nhận báo giá tốt nhất cho doanh nghiệp của
                bạn!
              </p>
              <a href="tel:0876789252" className="btn btn-cta btn-lg">
                <Phone className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                Gọi Ngay: 087.678.9252
              </a>
            </div>
          </Reveal>
        </section>
      </main>
    </>
  );
}
