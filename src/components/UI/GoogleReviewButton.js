import siteMetadata from '@/src/utils/siteMetaData';

// Link mở thẳng ô viết đánh giá trên hồ sơ Google của công ty. Chỉ xin nhận xét thật: không hứa quà, không xin số sao.
export default function GoogleReviewButton({ className = '' }) {
  if (!siteMetadata.googleReview) return null;
  return (
    <div className={`danh-gia ${className}`}>
      <div>
        <p className="danh-gia-hoi">Đã làm việc với Bảo Long Scrap?</p>
        <p>
          Vài dòng nhận xét của bạn giúp bà con ở Rạch Giá, An Giang tìm được chỗ bán phế liệu uy
          tín.
        </p>
      </div>
      <a className="nut" href={siteMetadata.googleReview} target="_blank" rel="noopener noreferrer">
        Đánh giá chúng tôi trên Google
      </a>
    </div>
  );
}
