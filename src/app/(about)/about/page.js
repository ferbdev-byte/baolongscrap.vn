import AboutSection from '@/src/components/sections/AboutSection';

export const metadata = {
  title: 'Giới Thiệu Công Ty Phế Liệu Tại An Giang',
  alternates: { canonical: '/about' },
  description:
    'Bảo Long Scrap thu mua phế liệu và tiêu hủy tài liệu tại Rạch Giá, An Giang: dịch vụ chuyên nghiệp, an toàn, thân thiện với môi trường. Gọi 087.678.9252.',
};

export default function About() {
  return (
    <>
      <h1 className="sr-only">
        Giới thiệu Bảo Long Scrap - thu mua phế liệu và tiêu hủy tài liệu tại An Giang
      </h1>
      <AboutSection />
    </>
  );
}
