import { Star } from 'lucide-react';
import siteMetadata from '@/src/utils/siteMetaData';

// Link mở thẳng ô viết đánh giá trên hồ sơ Google của công ty. Chỉ xin nhận xét thật: không hứa quà, không xin số sao.
export default function GoogleReviewButton({ className = '' }) {
  if (!siteMetadata.googleReview) return null;
  return (
    <div className={`glass flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between ${className}`}>
      <div>
        <p className="font-jakarta text-lg font-bold text-foreground">Đã làm việc với Bảo Long Scrap?</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Vài dòng nhận xét của bạn giúp bà con ở Rạch Giá, An Giang tìm được chỗ bán phế liệu uy tín.
        </p>
      </div>
      <a
        href={siteMetadata.googleReview}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-outline flex-shrink-0"
      >
        <Star className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        Đánh giá chúng tôi trên Google
      </a>
    </div>
  );
}
