import ModernContactSection from '@/src/components/sections/ModernContactSection';

export const metadata = {
  title: 'Liên Hệ & Báo Giá',
  alternates: { canonical: '/contact' },
  description: 'Liên hệ với Bảo Long Scrap để được tư vấn dịch vụ tiêu hủy tài liệu chuyên nghiệp.',
};

export default function Contact() {
  return (
    <>
      <h1 className="sr-only">Liên hệ Bảo Long Scrap - báo giá thu mua phế liệu và tiêu hủy tài liệu</h1>
      <ModernContactSection />
    </>
  );
}
