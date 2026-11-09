import AboutSection from '@/src/components/sections/AboutSection';

export const metadata = {
  title: 'Giới Thiệu',
  alternates: { canonical: '/about' },
  description:
    'Bảo Long Scrap là đơn vị tiên phong trong lĩnh vực thu mua phế liệu và tiêu hủy tài liệu tại An Giang. Chúng tôi cam kết mang đến dịch vụ chuyên nghiệp, an toàn và thân thiện với môi trường.',
};

export default function About() {
  return (
    <>
      <h1 className="sr-only">Giới thiệu Bảo Long Scrap - thu mua phế liệu và tiêu hủy tài liệu tại An Giang</h1>
      <AboutSection />
    </>
  );
}
