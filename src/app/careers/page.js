import Image from 'next/image';
import Link from 'next/link';
import ApplicationForm from '@/src/components/Careers/ApplicationForm';
import JobTable from '@/src/components/Careers/JobTable';
import { COMPANY } from '@/src/data/localPages';
import { PHOTOS } from '@/src/data/photos';
import '@/src/styles/tuyen-dung.css';

// The two postings as the owner wrote them; lists open in a column each
const jobPositions = [
  {
    id: 1,
    title: 'Nhân viên lao động phổ thông',
    department: 'Kho vận',
    location: 'An Giang',
    type: 'Toàn thời gian',
    urgent: true,
    lists: [
      [
        'Mô tả công việc',
        [
          'Phân loại, bốc xếp và xử lý phế liệu tại kho bãi.',
          'Hỗ trợ các công việc vận hành máy móc cơ bản (sẽ được đào tạo chi tiết).',
          'Sắp xếp hàng hóa trong kho gọn gàng, đảm bảo an toàn lao động.',
        ],
      ],
      [
        'Yêu cầu ứng viên',
        [
          'Có sức khỏe tốt, chịu khó, thật thà.',
          'Không yêu cầu kinh nghiệm hay bằng cấp.',
          'Có tinh thần trách nhiệm và sẵn sàng làm việc nhóm.',
        ],
      ],
      [
        'Quyền lợi',
        [
          'Lương thỏa thuận xứng đáng với năng suất.',
          'Cấp phát đầy đủ đồ bảo hộ lao động.',
          'Môi trường làm việc thoải mái, anh em đồng nghiệp hòa đồng.',
        ],
      ],
    ],
  },
  {
    id: 2,
    title: 'Kế toán kiêm hành chính văn phòng',
    department: 'Văn phòng',
    location: 'An Giang',
    type: 'Toàn thời gian',
    urgent: true,
    intro:
      'Công ty đang cần tuyển 01 nhân sự cho vị trí kế toán kiêm hành chính văn phòng, phù hợp với ứng viên mong muốn làm việc trong môi trường ổn định, chuyên nghiệp và có cơ hội gắn bó lâu dài.',
    lists: [
      [
        'Mô tả công việc',
        [
          'Thực hiện các công việc kế toán nội bộ cơ bản',
          'Quản lý chứng từ, sổ sách, hồ sơ văn phòng',
          'Theo dõi, sắp xếp và lưu trữ giấy tờ hành chính',
          'Hỗ trợ các công việc văn phòng phát sinh theo yêu cầu',
          'Phối hợp với các bộ phận để đảm bảo công việc được vận hành chính xác, hiệu quả',
        ],
      ],
      [
        'Yêu cầu ứng viên',
        [
          'Trung thực, có tinh thần trách nhiệm cao trong công việc',
          'Nhanh nhẹn, chủ động, biết sắp xếp công việc hợp lý',
          'Đặc biệt cẩn thận, kỹ tính, tỉ mỉ trong xử lý chứng từ, số liệu và công việc hành chính',
          'Có khả năng làm việc văn phòng, quản lý hồ sơ, giấy tờ ngăn nắp',
          'Biết sử dụng máy tính và các phần mềm văn phòng cơ bản',
          'Có kinh nghiệm liên quan đến kế toán hoặc hành chính là một lợi thế',
        ],
      ],
      [
        'Quyền lợi',
        [
          'Môi trường làm việc ổn định, lâu dài',
          'Thu nhập trao đổi trực tiếp khi phỏng vấn',
          'Được hướng dẫn và hỗ trợ trong quá trình làm việc',
          'Cơ hội gắn bó và phát triển cùng công ty',
        ],
      ],
    ],
    cvByEmail: true,
  },
];

// sizes: the width of the image after the crop (object-fit: cover), not of its frame
const yardPhotos = [
  {
    photo: PHOTOS['xe-cau'],
    className: 'mn-a',
    sizes: '(max-width: 860px) calc(150vw - 54px), (max-width: 1520px) 70vw, 1072px',
    title: 'Bốc xếp phế liệu',
    text: 'Phân loại, bốc xếp và xử lý phế liệu tại kho bãi.',
  },
  {
    photo: PHOTOS['may-ep'],
    className: 'mn-b',
    sizes: '(max-width: 860px) calc(83vw - 43px), (max-width: 1520px) 37vw, 565px',
    title: 'Vận hành máy',
    text: 'Hỗ trợ vận hành máy móc cơ bản, sẽ được đào tạo chi tiết.',
  },
  {
    photo: PHOTOS['xe-nang'],
    className: 'mn-c',
    sizes: '(max-width: 860px) calc(99vw - 51px), (max-width: 1520px) 44vw, 672px',
    title: 'Xếp kho gọn gàng',
    text: 'Sắp xếp hàng hóa trong kho gọn gàng, đảm bảo an toàn lao động.',
  },
];

const officeWork = [
  ['Kế toán nội bộ', 'Thực hiện các công việc kế toán nội bộ cơ bản.'],
  ['Chứng từ, sổ sách', 'Quản lý chứng từ, sổ sách, hồ sơ văn phòng.'],
  ['Giấy tờ hành chính', 'Theo dõi, sắp xếp và lưu trữ giấy tờ hành chính.'],
];

const reasons = [
  ['Không cần kinh nghiệm', 'Vị trí ở kho: không yêu cầu kinh nghiệm hay bằng cấp.'],
  ['Đồ bảo hộ lao động', 'Vị trí ở kho: cấp phát đầy đủ đồ bảo hộ lao động.'],
  [
    'Có người hướng dẫn',
    'Vị trí ở kho: được đào tạo chi tiết khi vận hành máy. Vị trí văn phòng: được hướng dẫn và hỗ trợ trong quá trình làm việc.',
  ],
  [
    'Gắn bó lâu dài',
    'Vị trí văn phòng: môi trường làm việc ổn định, lâu dài, có cơ hội gắn bó và phát triển cùng công ty.',
  ],
];

const mail = (
  <a href={`mailto:${COMPANY.email}`} className="nh-thu">
    {COMPANY.email}
  </a>
);
const call = <a href={`tel:${COMPANY.phoneIntl}`}>{COMPANY.phoneDisplay}</a>;

const recruitmentProcess = [
  ['Gửi hồ sơ', <>Nộp CV qua mẫu trên trang này, gửi email {mail} hoặc tới văn phòng.</>],
  ['Phỏng vấn', 'Trao đổi chuyên môn và sự phù hợp với công việc.'],
  ['Đánh giá', 'Phản hồi kết quả minh bạch, rõ ràng.'],
  ['Nhận việc', `Gia nhập đội ngũ ${COMPANY.name} và được hướng dẫn trong quá trình làm việc.`],
];

const faq = [
  [
    'Vị trí ở kho có cần kinh nghiệm không?',
    'Không. Vị trí nhân viên lao động phổ thông không yêu cầu kinh nghiệm hay bằng cấp. Phần vận hành máy móc cơ bản sẽ được đào tạo chi tiết.',
  ],
  [
    'Lương được tính thế nào?',
    'Nhân viên lao động phổ thông: lương thỏa thuận xứng đáng với năng suất. Kế toán kiêm hành chính văn phòng: thu nhập trao đổi trực tiếp khi phỏng vấn.',
  ],
  [
    'Chưa có CV thì nộp được không?',
    <>
      Được. Ô đính kèm CV trong mẫu không bắt buộc. Bạn cũng có thể gọi {call} hoặc tới văn phòng để
      nộp hồ sơ.
    </>,
  ],
  ['Có gửi CV qua email được không?', <>Được. Gửi CV qua email {mail}.</>],
  [
    'Có cấp đồ bảo hộ không?',
    'Có, với vị trí nhân viên lao động phổ thông: cấp phát đầy đủ đồ bảo hộ lao động.',
  ],
  [
    'Làm việc ở đâu, giờ nào?',
    <>
      Cả hai vị trí làm toàn thời gian tại An Giang. Văn phòng công ty ở {COMPANY.streetAddress}.
      Cần hỏi giờ làm cụ thể, gọi {call}.
    </>,
  ],
];

export default function CareersPage() {
  const count = jobPositions.length;
  return (
    <div className="td">
      <section className="td-dau" aria-labelledby="td-tieu">
        <nav className="vet" aria-label="Đường dẫn">
          <Link href="/">Trang chủ</Link> / <span aria-current="page">Tuyển dụng</span>
        </nav>
        <h1 className="ten-lon chu-anh td-chu" id="td-tieu">
          {/* the space keeps the read-out heading from running "Scrap" into the big word */}
          <span className="sr-only">Tuyển dụng tại {COMPANY.name}</span>{' '}
          {/* Ê plus a drawn hook: the font's own Ể hook floats loose at this size */}
          <span className="d" data-chu="TUYÊN" aria-hidden="true">
            TUY
            <span className="co-hoi">
              Ê<i className="hoi" />
            </span>
            N
          </span>{' '}
          <span className="d" data-chu="DỤNG" aria-hidden="true">
            DỤNG
          </span>
        </h1>
        <div className="td-duoi">
          <p className="td-moi">
            {COMPANY.name} cần người làm ở kho và ở văn phòng, toàn thời gian tại An Giang.
          </p>
          <div className="nut-hang">
            <a className="nut nut-chanh" href="#vi-tri">
              Xem vị trí
            </a>
            <a className="nut" href="#nop-ho-so">
              Nộp hồ sơ
            </a>
          </div>
          <dl className="td-so">
            <div>
              <dt>Vị trí đang mở</dt>
              <dd>{count}</dd>
            </div>
            <div>
              <dt>Hình thức</dt>
              <dd>Toàn thời gian</dd>
            </div>
            <div>
              <dt>Nơi làm việc</dt>
              <dd>An Giang</dd>
            </div>
          </dl>
          <div className="tem" role="img" aria-label={`Đang tuyển ${count} vị trí`}>
            <svg viewBox="0 0 200 200" aria-hidden="true">
              <defs>
                <path id="td-vong" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
              </defs>
              <circle className="tem-nen" cx="100" cy="100" r="99" />
              <g className="tem-xoay">
                <g>
                  <text className="tem-vong">
                    <textPath href="#td-vong">
                      {COMPANY.name.toLocaleUpperCase('vi')} • RẠCH GIÁ • AN GIANG •
                    </textPath>
                  </text>
                </g>
              </g>
              <text className="tem-nho" x="100" y="71" textAnchor="middle">
                Đang tuyển
              </text>
              <text className="tem-so" x="100" y="119" textAnchor="middle">
                {count}
              </text>
              <text className="tem-nho" x="100" y="141" textAnchor="middle">
                vị trí
              </text>
            </svg>
          </div>
        </div>
      </section>

      <section className="khu" id="vi-tri" aria-labelledby="vt-tieu">
        {/* #positions: the old page's anchor */}
        <div className="khu-dau" id="positions">
          <h2 className="tieu" id="vt-tieu">
            Vị trí đang tuyển
          </h2>
          <p className="tieu-phu">
            Hai vị trí toàn thời gian tại An Giang. Bấm vào từng dòng để xem mô tả, yêu cầu và quyền
            lợi.
          </p>
        </div>
        <JobTable jobs={jobPositions} />
      </section>

      <section className="mn" id="mot-ngay" aria-labelledby="mn-tieu">
        <div className="khu">
          <div className="khu-dau">
            <h2 className="tieu" id="mn-tieu">
              Một ngày ở kho và văn phòng
            </h2>
            <p className="tieu-phu">
              {COMPANY.name} thành lập năm {COMPANY.foundingYear}, văn phòng ở phường Rạch Giá, tỉnh
              An Giang.
            </p>
          </div>

          <div className="mn-noi">
            <h3>Ở kho</h3>
            <p>Nhân viên lao động phổ thông</p>
          </div>
          <div className="mn-luoi">
            {yardPhotos.map(({ photo, className, sizes, title, text }) => (
              <figure key={title} className={className}>
                <Image
                  src={photo.src}
                  width={photo.w}
                  height={photo.h}
                  alt={photo.alt}
                  sizes={sizes}
                />
                <figcaption>
                  <b>{title}</b>
                  {text}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mn-noi">
            <h3>Ở văn phòng</h3>
            <p>Kế toán kiêm hành chính văn phòng</p>
          </div>
          <div className="mn-vp">
            <ul>
              {officeWork.map(([title, text]) => (
                <li key={title}>
                  <b>{title}</b>
                  {text}
                </li>
              ))}
            </ul>
            <p>
              <b>Địa chỉ văn phòng</b>
              {COMPANY.streetAddress}.
            </p>
          </div>
        </div>

        <div className="xanh mn-xanh">
          <div className="trong mn-vs">
            <h2 className="mn-vs-tieu">Vì sao làm ở đây</h2>
            <figure className="mn-doi">
              <Image
                src={PHOTOS['doi-ngu'].src}
                width={PHOTOS['doi-ngu'].w}
                height={PHOTOS['doi-ngu'].h}
                alt={PHOTOS['doi-ngu'].alt}
                sizes="(max-width: 860px) calc(100vw - 32px), (max-width: 1520px) 47vw, 712px"
              />
              <figcaption>
                <b>Đội ngũ {COMPANY.name}</b>
                Môi trường làm việc thoải mái, anh em đồng nghiệp hòa đồng.
              </figcaption>
            </figure>
            <dl className="mn-ds">
              {reasons.map(([title, text]) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
            <a className="nut nut-chanh mn-nop" href="#nop-ho-so">
              Nộp hồ sơ
            </a>
          </div>
        </div>
      </section>

      <section className="khu" id="quy-trinh" aria-labelledby="qt-tieu">
        <div className="khu-dau">
          <h2 className="tieu" id="qt-tieu">
            Ứng tuyển qua bốn bước
          </h2>
          <p className="tieu-phu">Từ lúc gửi hồ sơ tới ngày nhận việc.</p>
        </div>
        <ol className="qt-ds">
          {recruitmentProcess.map(([title, text]) => (
            <li key={title}>
              <b>{title}</b>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="nh" id="nop-ho-so" aria-labelledby="nh-tieu">
        <div className="trong nh-luoi">
          <div className="nh-dau">
            <h2 className="nh-tieu" id="nh-tieu">
              Nộp hồ sơ
            </h2>
            <p className="nh-cau">
              Chỉ cần họ tên, số điện thoại, email và vị trí muốn làm. Chưa có CV vẫn nộp được.
            </p>
          </div>
          {/* #application-form: the old page's anchor, and where "Ứng tuyển vị trí này" lands */}
          <div className="nh-the" id="application-form">
            <ApplicationForm
              positions={jobPositions.map(({ title, department }) => ({ title, department }))}
            />
          </div>
          <div className="nh-khac">
            <h3 className="nh-khac-tieu">Hoặc nộp theo cách khác</h3>
            <dl>
              <div>
                <dt>Gọi điện</dt>
                <dd>
                  <a className="nh-goi" href={`tel:${COMPANY.phoneIntl}`}>
                    {COMPANY.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt>Gửi CV qua email</dt>
                <dd>{mail}</dd>
              </div>
              <div>
                <dt>Tới văn phòng</dt>
                <dd>{COMPANY.streetAddress}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="khu" id="hoi-dap" aria-labelledby="hd-tieu">
        <div className="khu-dau">
          <h2 className="tieu" id="hd-tieu">
            Câu hỏi thường gặp
          </h2>
          <p className="tieu-phu">Chưa thấy câu bạn cần? Gọi {call}.</p>
        </div>
        <div className="hoi-ds">
          {faq.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
