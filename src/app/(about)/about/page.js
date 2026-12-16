import Link from 'next/link';
import AboutSection from '@/src/components/sections/AboutSection';
import { AREAS_NOTE, COMPANY, LOCAL_PAGES } from '@/src/data/localPages';
import businessData from '@/src/data/businessData.json';

export const metadata = {
  title: 'Giới Thiệu Công Ty Phế Liệu Tại An Giang',
  alternates: { canonical: '/about' },
  description:
    'Bảo Long Scrap thu mua phế liệu và tiêu hủy tài liệu tại Rạch Giá, An Giang: dịch vụ chuyên nghiệp, an toàn, thân thiện với môi trường. Gọi 087.678.9252.',
};

// Facts the site already states elsewhere (company data, footer hours, the four service pages): nothing new is claimed here
const TAX_ID = businessData.description.match(/Mã số thuế[^:]*:\s*(\d+)/)?.[1];
const FACTS = [
  ['Tên công ty', COMPANY.legalName],
  TAX_ID && ['Mã số thuế', TAX_ID],
  ['Địa chỉ', COMPANY.streetAddress],
  ['Điện thoại, Zalo', COMPANY.phoneDisplay],
  ['Email', COMPANY.email],
  ['Giờ làm việc', 'Thứ 2 - Thứ 7, 8:00 - 17:00'],
].filter(Boolean);

export default function About() {
  return (
    <>
      <h1 className="sr-only">
        Giới thiệu Bảo Long Scrap - thu mua phế liệu và tiêu hủy tài liệu tại An Giang
      </h1>
      <AboutSection />
      <section className="w-full max-w-5xl mx-auto px-6 py-16 grid gap-8 md:grid-cols-2">
        <div className="bg-card p-8 rounded-2xl border border-border">
          <h2 className="text-2xl font-bold mb-6">Thông tin công ty</h2>
          <dl className="space-y-3">
            {FACTS.map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="bg-card p-8 rounded-2xl border border-border">
          <h2 className="text-2xl font-bold mb-6">Dịch vụ</h2>
          <ul className="space-y-4">
            {LOCAL_PAGES.map(page => (
              <li key={page.slug}>
                <Link href={`/${page.slug}`} className="font-semibold text-primary hover:underline">
                  {page.title}
                </Link>
                <p className="text-sm text-muted-foreground mt-1">{page.description}</p>
              </li>
            ))}
          </ul>
          <p className="text-sm text-muted-foreground mt-6">{AREAS_NOTE}</p>
        </div>
      </section>
    </>
  );
}
