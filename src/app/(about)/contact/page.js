import ModernContactSection from '@/src/components/sections/ModernContactSection';

export const metadata = {
  title: 'Liên Hệ & Báo Giá',
  alternates: { canonical: '/contact' },
  description:
    'Liên hệ Bảo Long Scrap tại Rạch Giá, An Giang để được báo giá thu mua phế liệu, tiêu hủy tài liệu và phá dỡ. Gọi hoặc nhắn Zalo 087.678.9252.',
};

export default function Contact() {
  return (
    <>
      <h1 className="sr-only">
        Liên hệ Bảo Long Scrap - báo giá thu mua phế liệu và tiêu hủy tài liệu
      </h1>
      <ModernContactSection />
    </>
  );
}
