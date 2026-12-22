import Link from 'next/link';
import '@/src/styles/trang-phu.css';

export const metadata = {
  title: 'Điều khoản sử dụng và chính sách bảo mật',
  alternates: { canonical: '/chinh-sach-bao-mat' },
  // og:url must point at this page (the root layout sets it to the home page); Meta's app
  // review rejects a privacy policy URL whose og:url is the home page.
  openGraph: {
    title: 'Điều khoản sử dụng và chính sách bảo mật | Bảo Long Scrap',
    description:
      'Điều khoản sử dụng và chính sách bảo mật dữ liệu cá nhân của website baolongscrap.vn và Zalo Mini App Bảo Long Scrap.',
    url: '/chinh-sach-bao-mat',
    siteName: 'Bảo Long Scrap',
    locale: 'vi_VN',
    type: 'website',
  },
  description:
    'Điều khoản sử dụng và chính sách bảo mật dữ liệu cá nhân của website baolongscrap.vn và Zalo Mini App Bảo Long Scrap.',
};

// Linked from the Zalo Mini App review form ("Điều khoản sử dụng"), which requires the
// permissions and personal data the app uses to be listed here. Keep in sync with zalo-mini-app/.
const SECTIONS = [
  {
    title: '1. Phạm vi áp dụng',
    body: [
      'Điều khoản và chính sách này áp dụng cho website baolongscrap.vn và Zalo Mini App "Bảo Long Scrap" (gọi chung là "Dịch vụ") do Bảo Long Scrap vận hành.',
      'Khi sử dụng Dịch vụ, bạn đồng ý với các nội dung dưới đây.',
    ],
  },
  {
    title: '2. Dữ liệu cá nhân chúng tôi thu thập',
    body: [
      'Chỉ những thông tin bạn tự nhập vào form Liên hệ / Báo giá / Ứng tuyển: họ tên, email, số điện thoại (không bắt buộc), dịch vụ quan tâm và nội dung yêu cầu.',
      'Thông tin kỹ thuật kèm theo yêu cầu: địa chỉ IP và loại trình duyệt, dùng để chống spam.',
      'Trên website, nếu bạn đồng ý cookie phân tích, chúng tôi dùng Google Analytics để thống kê lượt truy cập ẩn danh.',
    ],
  },
  {
    title: '3. Quyền Zalo Mini App sử dụng',
    body: [
      'Tên hiển thị Zalo: chỉ khi bạn bấm "Dùng tên Zalo" trong form và đồng ý trên hộp thoại xin phép của Zalo, tên này được điền sẵn vào ô Họ tên. Mini App không lưu ID hay ảnh đại diện Zalo của bạn.',
      'Mini App KHÔNG truy cập số điện thoại Zalo, vị trí, camera, danh bạ hay thư viện ảnh của bạn; số điện thoại trong form là do bạn tự nhập.',
      'Các nút "Gọi ngay", "Chat Zalo" và "Chia sẻ" chỉ mở màn hình gọi điện, cửa sổ chat với Bảo Long Scrap hoặc bảng chia sẻ của Zalo khi bạn bấm; Mini App không đọc nội dung các thao tác đó.',
    ],
  },
  {
    title: '4. Mục đích sử dụng',
    body: [
      'Liên hệ lại để tư vấn, báo giá, thu gom phế liệu, tiêu hủy tài liệu hoặc xử lý hồ sơ ứng tuyển theo yêu cầu của bạn.',
      'Chúng tôi không bán, cho thuê hay chia sẻ dữ liệu của bạn cho bên thứ ba vì mục đích quảng cáo.',
    ],
  },
  {
    title: '5. Lưu trữ và bảo mật',
    body: [
      'Dữ liệu được lưu trên hệ thống cơ sở dữ liệu Supabase có kiểm soát truy cập; chỉ nhân viên phụ trách mới xem được.',
      'Thông báo yêu cầu mới được gửi nội bộ cho nhân viên qua Telegram, email và ứng dụng nội bộ để phản hồi nhanh.',
      'Dữ liệu được giữ trong thời gian cần thiết để phục vụ yêu cầu và nghĩa vụ kế toán, pháp lý liên quan.',
    ],
  },
  {
    title: '6. Quyền của bạn',
    body: [
      'Bạn có quyền yêu cầu xem, sửa, xóa dữ liệu cá nhân hoặc rút lại sự đồng ý bất kỳ lúc nào bằng cách gửi email tới info@baolongscrap.vn hoặc gọi 087.678.9252. Chúng tôi sẽ xác nhận và xử lý trong thời gian sớm nhất.',
      'Với Zalo Mini App, bạn cũng có thể rút lại sự đồng ý trong phần cài đặt Mini App của Zalo; yêu cầu này được Zalo chuyển tới chúng tôi để xử lý.',
    ],
  },
  {
    title: '7. Điều khoản sử dụng',
    body: [
      'Thông tin giá, dịch vụ trên Dịch vụ chỉ mang tính tham khảo; báo giá chính thức được xác nhận trực tiếp với khách hàng.',
      'Không gửi nội dung sai sự thật, vi phạm pháp luật hoặc spam qua các form của Dịch vụ.',
      'Chúng tôi có thể cập nhật nội dung này; phiên bản mới có hiệu lực khi được đăng tại trang này.',
    ],
  },
  {
    title: '8. Liên hệ',
    body: [
      'Bảo Long Scrap — A17-36A Khu Nam An Hòa, Phường Rạch Giá, Tỉnh An Giang.',
      'Điện thoại: 087.678.9252 · Email: info@baolongscrap.vn',
    ],
  },
];

export default function PrivacyPolicy() {
  return (
    <div className="tp">
      <section className="bai gon">
        <nav className="vet" aria-label="Đường dẫn">
          <Link href="/">Trang chủ</Link> / <span aria-current="page">Chính sách bảo mật</span>
        </nav>
        <div className="bai-tren">
          <h1>Điều khoản sử dụng & Chính sách bảo mật</h1>
          <div className="bai-phu">
            <p>Áp dụng cho website baolongscrap.vn và Zalo Mini App Bảo Long Scrap.</p>
            <p>Cập nhật 09/11/2026</p>
          </div>
        </div>
      </section>

      <section className="khu">
        <div className="muc-ds">
          {SECTIONS.map(({ title, body }) => (
            <div key={title} className="muc">
              <h2>{title}</h2>
              <ul>
                {body.map(line => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
