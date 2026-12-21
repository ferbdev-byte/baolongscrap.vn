import Link from 'next/link';
import ModernContactSection from '@/src/components/sections/ModernContactSection';
import { PageStructuredData } from '@/src/components/SEO/StructuredData';
import { AREAS_NOTE, COMPANY, LOCAL_PAGES } from '@/src/data/localPages';
import GoogleReviewButton from '@/src/components/UI/GoogleReviewButton';

export const metadata = {
  title: 'Liên Hệ & Báo Giá',
  alternates: { canonical: '/contact' },
  description:
    'Liên hệ Bảo Long Scrap tại Rạch Giá, An Giang để được báo giá thu mua phế liệu, tiêu hủy tài liệu và phá dỡ. Gọi hoặc nhắn Zalo 087.678.9252.',
};

export default function Contact() {
  return (
    <>
      <PageStructuredData
        type="ContactPage"
        path="/contact"
        name="Liên Hệ & Báo Giá | Bảo Long Scrap"
        description={metadata.description}
        crumb="Liên hệ"
      />
      <h1 className="sr-only">
        Liên hệ Bảo Long Scrap - báo giá thu mua phế liệu và tiêu hủy tài liệu
      </h1>
      <ModernContactSection />

      {/* What can be asked here, where and when: every fact comes from src/data/localPages.js and the footer */}
      <section
        aria-labelledby="contact-services"
        className="relative mx-auto mb-20 w-full max-w-7xl px-5 text-foreground sm:px-10"
      >
        <h2 id="contact-services" className="font-jakarta text-2xl font-bold sm:text-3xl">
          Bảo Long Scrap nhận báo giá những dịch vụ nào
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {LOCAL_PAGES.map(page => (
            <li key={page.slug} className="glass p-5">
              <Link
                href={`/${page.slug}`}
                className="font-semibold text-primary underline-offset-4 hover:underline"
              >
                {page.footerLabel}
              </Link>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{page.description}</p>
            </li>
          ))}
        </ul>

        <h2 className="mt-12 font-jakarta text-2xl font-bold sm:text-3xl">
          Khu vực phục vụ và giờ làm việc
        </h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">{AREAS_NOTE}</p>
        <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
          Văn phòng: {COMPANY.streetAddress}. Làm việc từ Thứ 2 đến Thứ 7, 8:00 - 17:00. Gọi hoặc
          nhắn Zalo <a href={`tel:${COMPANY.phoneTel}`}>{COMPANY.phoneDisplay}</a>, email{' '}
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
        </p>
        <GoogleReviewButton className="mt-10" />
      </section>
    </>
  );
}
