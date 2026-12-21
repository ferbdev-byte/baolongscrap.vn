import Link from 'next/link';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { Reveal, RevealItem } from '@/src/components/UI/Reveal';
import IconTile from '@/src/components/UI/IconTile';
import BaoGiaForm from '@/src/components/LocalPage/BaoGiaForm';
import { getAllBlogs } from '@/src/utils/getBlogs';
import { AREAS_NOTE, COMPANY, getLocalPage } from '@/src/data/localPages';

// A page's own openGraph replaces the site-wide one, so the share image is repeated here (same image and size as layout.js)
const SHARE_IMAGE = {
  url: `${COMPANY.siteUrl}/social-banner.png`,
  width: 1200,
  height: 630,
  alt: COMPANY.name,
};

/** Next metadata for a local page: the title template adds " | Bảo Long Scrap", so the title here stays short. */
export function localMetadata(page) {
  const url = `/${page.slug}`;
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: url },
    openGraph: {
      title: page.title,
      description: page.description,
      url: COMPANY.siteUrl + url,
      siteName: COMPANY.name,
      locale: 'vi_VN',
      type: 'website',
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.title,
      description: page.description,
      images: [SHARE_IMAGE],
    },
  };
}

function structuredData(page) {
  const url = `${COMPANY.siteUrl}/${page.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: COMPANY.siteUrl },
          { '@type': 'ListItem', position: 2, name: page.h1, item: url },
        ],
      },
      {
        '@type': 'Service',
        name: page.serviceName,
        description: page.description,
        url,
        areaServed: page.areaServed.map(name => ({ '@type': 'AdministrativeArea', name })),
        provider: {
          '@type': 'LocalBusiness',
          '@id': COMPANY.orgId,
          name: COMPANY.name,
          telephone: COMPANY.phoneIntl,
          email: COMPANY.email,
          url: COMPANY.siteUrl,
          address: {
            '@type': 'PostalAddress',
            streetAddress: COMPANY.streetAddress,
            addressCountry: 'VN',
          },
          geo: { '@type': 'GeoCoordinates', latitude: COMPANY.lat, longitude: COMPANY.lng },
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: page.faq.map(item => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  };
}

export default async function LocalServicePage({ page }) {
  const allBlogs = await getAllBlogs();
  const posts = page.relatedPosts
    .map(slug => allBlogs.find(blog => blog._raw.flattenedPath === slug))
    .filter(Boolean);
  const otherPages = page.relatedPages.map(getLocalPage).filter(Boolean);
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${COMPANY.lat},${COMPANY.lng}`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(page)) }}
      />

      <div className="min-h-screen">
        {/* Hero */}
        <section className="section pb-10">
          {/* Shown from the server, no JS fade-in: the H1 is the LCP element */}
          <div className="mx-auto max-w-4xl space-y-6 pt-10 text-center md:pt-16">
            <span className="eyebrow">{page.eyebrow}</span>
            <h1 className="heading-lg md:text-6xl">{page.h1}</h1>
            <p className="lead mx-auto max-w-3xl">{page.lead}</p>
            <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
              <a href={`tel:${COMPANY.phoneTel}`} className="btn btn-cta btn-lg">
                <Phone className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                Gọi ngay: {COMPANY.phoneDisplay}
              </a>
              <a
                href={COMPANY.zalo}
                className="btn btn-outline btn-lg"
                rel="noopener noreferrer"
                target="_blank"
              >
                <MessageCircle className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                Nhắn Zalo
              </a>
            </div>
          </div>
        </section>

        {/* Highlights */}
        <section className="section pt-0">
          <Reveal stagger className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {page.highlights.map(item => (
              <RevealItem key={item.title}>
                <div className="glass h-full space-y-3 p-6">
                  <IconTile icon={CheckCircle2} />
                  <h2 className="font-jakarta text-lg font-bold text-foreground">{item.title}</h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </div>
              </RevealItem>
            ))}
          </Reveal>
        </section>

        {/* What we take / who needs it */}
        <section className="section pt-0">
          <Reveal className="mx-auto max-w-4xl space-y-6">
            <h2 className="heading-lg !text-3xl md:!text-4xl">{page.listTitle}</h2>
            <ul className="space-y-3">
              {page.list.map(item => (
                <li key={item} className="flex items-start gap-3 text-foreground/85">
                  <CheckCircle2
                    className="mt-1 h-5 w-5 flex-shrink-0 text-primary"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            {page.listNote && <p className="text-muted-foreground">{page.listNote}</p>}
          </Reveal>
        </section>

        {/* Steps */}
        <section className="section pt-0">
          <Reveal className="mx-auto max-w-4xl space-y-8">
            <h2 className="heading-lg !text-3xl md:!text-4xl">{page.stepsTitle}</h2>
            <ol className="space-y-4">
              {page.steps.map((step, index) => (
                <li key={step.title} className="glass flex items-start gap-5 p-5 md:p-6">
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-2xl bg-primary font-bold text-primary-foreground shadow-[var(--glow)]">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-jakarta text-lg font-bold text-foreground">{step.title}</h3>
                    <p className="mt-1 leading-relaxed text-muted-foreground">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            {page.note && (
              <div className="rounded-2xl border border-primary/30 bg-primary/[0.06] p-5 md:p-6">
                <h3 className="font-jakarta text-lg font-bold text-foreground">{page.noteTitle}</h3>
                <p className="mt-2 leading-relaxed text-foreground/85">{page.note}</p>
              </div>
            )}
          </Reveal>
        </section>

        {/* Area and office */}
        <section className="section pt-0">
          <Reveal className="glass mx-auto max-w-4xl space-y-5 p-6 md:p-8">
            <h2 className="heading-lg !text-3xl md:!text-4xl">Khu vực phục vụ và văn phòng</h2>
            <p className="leading-relaxed text-foreground/85">{AREAS_NOTE}</p>
            <address className="flex items-start gap-3 not-italic text-foreground/85">
              <MapPin
                className="mt-1 h-5 w-5 flex-shrink-0 text-primary"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>
                <strong className="text-foreground">{COMPANY.legalName}</strong>
                <br />
                {COMPANY.streetAddress}
                <br />
                Hotline{' '}
                <a className="text-primary" href={`tel:${COMPANY.phoneTel}`}>
                  {COMPANY.phoneDisplay}
                </a>
                {' · '}
                <a className="text-primary" href={`mailto:${COMPANY.email}`}>
                  {COMPANY.email}
                </a>
              </span>
            </address>
            <a href={mapUrl} className="btn btn-outline" rel="noopener noreferrer" target="_blank">
              Chỉ đường
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </Reveal>
        </section>

        {/* FAQ */}
        <section className="section pt-0">
          <Reveal className="mx-auto max-w-4xl space-y-6">
            <h2 className="heading-lg !text-3xl md:!text-4xl">Câu hỏi thường gặp</h2>
            <div className="space-y-3">
              {page.faq.map(item => (
                <details key={item.q} className="glass group p-5 md:p-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-jakarta text-lg font-semibold text-foreground">
                    {item.q}
                    <ChevronDown
                      className="h-5 w-5 flex-shrink-0 text-primary transition-transform group-open:rotate-180"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-3 leading-relaxed text-foreground/85">{item.a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </section>

        {/* Related posts and pages */}
        {(posts.length > 0 || otherPages.length > 0) && (
          <section className="section pt-0">
            <Reveal className="mx-auto max-w-4xl space-y-8">
              {posts.length > 0 && (
                <div className="space-y-4">
                  <h2 className="heading-lg !text-3xl md:!text-4xl">Bài viết nên đọc</h2>
                  <ul className="space-y-2">
                    {posts.map(blog => (
                      <li key={blog._raw.flattenedPath}>
                        <Link
                          href={`/blogs/${blog._raw.flattenedPath}`}
                          className="text-primary underline-offset-4 hover:underline"
                        >
                          {blog.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {otherPages.length > 0 && (
                <div className="space-y-4">
                  <h2 className="font-jakarta text-xl font-bold text-foreground">
                    Dịch vụ khác của Bảo Long Scrap
                  </h2>
                  <ul className="flex flex-wrap gap-3">
                    {otherPages.map(other => (
                      <li key={other.slug}>
                        <Link href={`/${other.slug}`} className="btn btn-outline">
                          {other.footerLabel}
                          <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </Reveal>
          </section>
        )}

        {/* Final CTA */}
        <section className="section pt-0">
          <Reveal className="glass relative mx-auto max-w-5xl overflow-hidden px-6 py-12 text-center md:px-12">
            <div className="pointer-events-none absolute left-1/2 top-0 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/30 blur-[90px]" />
            <div className="relative space-y-5">
              <h2 className="heading-lg !text-3xl md:!text-4xl">
                Cần báo giá {page.serviceName.toLowerCase()}?
              </h2>
              <p className="lead">
                Gọi, nhắn Zalo hoặc gửi form bên dưới. Chúng tôi báo giá theo khối lượng.
              </p>
              <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a href={`tel:${COMPANY.phoneTel}`} className="btn btn-cta btn-lg">
                  <Phone className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  Gọi {COMPANY.phoneDisplay}
                </a>
                <a
                  href={COMPANY.zalo}
                  className="btn btn-outline btn-lg"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <MessageCircle className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  Nhắn Zalo
                </a>
              </div>
              <BaoGiaForm
                serviceName={page.serviceName}
                slug={page.slug}
                types={page.formTypes || []}
                phone={COMPANY.phoneDisplay}
              />
            </div>
          </Reveal>
        </section>
      </div>
    </>
  );
}
