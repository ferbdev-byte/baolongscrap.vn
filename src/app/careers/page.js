import Link from 'next/link';
import ApplicationForm from '@/src/components/Careers/ApplicationForm';
import JobTable from '@/src/components/Careers/JobTable';
import { COMPANY } from '@/src/data/localPages';
import '@/src/styles/trang-phu.css';

const jobPositions = [
  {
    id: 1,
    title: 'Nhân viên lao động phổ thông',
    department: 'Kho vận',
    location: 'An Giang',
    type: 'Toàn thời gian',
    urgent: true,
    description: `Mô tả công việc:
- Phân loại, bốc xếp và xử lý phế liệu tại kho bãi.
- Hỗ trợ các công việc vận hành máy móc cơ bản (sẽ được đào tạo chi tiết).
- Sắp xếp hàng hóa trong kho gọn gàng, đảm bảo an toàn lao động.

Yêu cầu ứng viên:
- Có sức khỏe tốt, chịu khó, thật thà.
- Không yêu cầu kinh nghiệm hay bằng cấp.
- Có tinh thần trách nhiệm và sẵn sàng làm việc nhóm.

Quyền lợi:
- Lương thỏa thuận xứng đáng với năng suất.
- Hỗ trợ ăn trưa và cấp phát đầy đủ đồ bảo hộ lao động.
- Môi trường làm việc thoải mái, anh em đồng nghiệp hòa đồng.`,
  },
  {
    id: 2,
    title: 'Kế toán kiêm hành chính văn phòng',
    department: 'Văn phòng',
    location: 'An Giang',
    type: 'Toàn thời gian',
    urgent: true,
    description: `Công ty đang cần tuyển 01 nhân sự cho vị trí kế toán kiêm hành chính văn phòng, phù hợp với ứng viên mong muốn làm việc trong môi trường ổn định, chuyên nghiệp và có cơ hội gắn bó lâu dài.

Yêu cầu ứng viên:
- Trung thực, có tinh thần trách nhiệm cao trong công việc
- Nhanh nhẹn, chủ động, biết sắp xếp công việc hợp lý
- Đặc biệt cẩn thận, kỹ tính, tỉ mỉ trong xử lý chứng từ, số liệu và công việc hành chính
- Có khả năng làm việc văn phòng, quản lý hồ sơ, giấy tờ ngăn nắp
- Biết sử dụng máy tính và các phần mềm văn phòng cơ bản
- Có kinh nghiệm liên quan đến kế toán hoặc hành chính là một lợi thế

Mô tả công việc:
- Thực hiện các công việc kế toán nội bộ cơ bản
- Quản lý chứng từ, sổ sách, hồ sơ văn phòng
- Theo dõi, sắp xếp và lưu trữ giấy tờ hành chính
- Hỗ trợ các công việc văn phòng phát sinh theo yêu cầu
- Phối hợp với các bộ phận để đảm bảo công việc được vận hành chính xác, hiệu quả

Quyền lợi:
- Môi trường làm việc ổn định, lâu dài
- Thu nhập trao đổi trực tiếp khi phỏng vấn
- Được hướng dẫn và hỗ trợ trong quá trình làm việc
- Cơ hội gắn bó và phát triển cùng công ty

Liên hệ ứng tuyển: Gửi CV qua email info@baolongscrap.vn`,
  },
];

const workEnvironment = [
  {
    title: 'Môi trường xanh',
    description:
      'Cùng chung tay tạo nên những giá trị bền vững và bảo vệ môi trường, mang lại dấu ấn tích cực cho cộng đồng.',
  },
  {
    title: 'Tôn trọng & cộng tác',
    description:
      'Văn hóa mở, luôn lắng nghe và khuyến khích mỗi cá nhân đóng góp ý tưởng để đội ngũ cùng tiến lên.',
  },
  {
    title: 'Cơ hội thăng tiến',
    description:
      'Sự nghiệp gắn liền với sự phát triển của công ty, lộ trình thăng tiến minh bạch, công bằng.',
  },
];

const recruitmentProcess = [
  { title: 'Gửi hồ sơ', description: 'Nộp CV qua form trực tuyến hoặc tới văn phòng.' },
  { title: 'Phỏng vấn', description: 'Trao đổi chuyên môn và sự phù hợp văn hóa.' },
  { title: 'Đánh giá', description: 'Phản hồi kết quả minh bạch, rõ ràng.' },
  { title: 'Nhận việc', description: `Gia nhập đội ngũ ${COMPANY.name}.` },
];

export default function CareersPage() {
  return (
    <div className="tp">
      <section className="bai gon">
        <nav className="vet" aria-label="Đường dẫn">
          <Link href="/">Trang chủ</Link> / <span aria-current="page">Tuyển dụng</span>
        </nav>
        <div className="bai-tren">
          <h1>
            Gia nhập <span className="whitespace-nowrap">{COMPANY.name}</span>
          </h1>
          <p className="bai-phu">
            Chúng tôi tìm kiếm những cá nhân tận tâm, có chung tầm nhìn về một ngành công nghiệp tái
            chế chuyên nghiệp, an toàn và bảo vệ môi trường.
          </p>
          <div className="nut-hang">
            <a className="nut nut-chanh" href="#positions">
              Xem {jobPositions.length} vị trí đang tuyển
            </a>
            <a className="nut" href="#application-form">
              Nộp hồ sơ trực tiếp
            </a>
          </div>
        </div>
        <div className="bai-duoi">
          {/* Ê plus a drawn hook: the font's own Ể hook floats loose at this size */}
          <p className="ten-lon" aria-hidden="true">
            Tuy
            <span className="co-hoi">
              ê<i className="hoi" />
            </span>
            n dụng
          </p>
        </div>
      </section>

      <section className="khu" id="positions">
        <div className="khu-dau">
          <h2 className="tieu">Vị trí đang mở</h2>
        </div>
        <JobTable jobs={jobPositions} />
      </section>

      <section className="khu">
        <div className="khu-dau">
          <h2 className="tieu">Môi trường làm việc</h2>
          <p className="tieu-phu">
            Đề cao tính thực tế, kỷ luật, an toàn và cơ hội thăng tiến minh bạch cho mọi nhân sự.
          </p>
        </div>
        <ul className="cam-luoi">
          {workEnvironment.map(item => (
            <li key={item.title}>
              <b>{item.title}</b>
              {item.description}
            </li>
          ))}
        </ul>
      </section>

      <section className="khu">
        <div className="khu-dau">
          <h2 className="tieu">Quy trình ứng tuyển</h2>
          <p className="tieu-phu">Nhanh chóng, rõ ràng và tôn trọng thời gian của ứng viên.</p>
        </div>
        <ol className="buoc-ds">
          {recruitmentProcess.map(step => (
            <li key={step.title}>
              <b>{step.title}</b>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="goi" id="application-form">
        <div className="trong">
          <h2>Nộp hồ sơ tự ứng tuyển</h2>
          <p>Điền đầy đủ thông tin bên dưới và đính kèm CV (PDF/DOC/DOCX).</p>
          <ApplicationForm positions={jobPositions.map(job => job.title)} />
        </div>
      </section>
    </div>
  );
}
