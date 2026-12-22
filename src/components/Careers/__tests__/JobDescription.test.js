// the Node build: jsdom would pick the browser one, which needs TextEncoder
import { renderToStaticMarkup } from 'react-dom/server.node';
import JobDescription, { jobBlocks } from '../JobDescription';

const TEXT = `Công ty đang cần tuyển 01 nhân sự.

Yêu cầu ứng viên:
- Nam, độ tuổi từ 25 đến 35
- Trung thực

Quyền lợi:
- Thu nhập trao đổi trực tiếp khi phỏng vấn

Liên hệ ứng tuyển: Gửi CV qua email info@baolongscrap.vn`;

describe('job description on /careers', () => {
  it('reads "Heading:" lines as titled lists and other lines as paragraphs', () => {
    expect(jobBlocks(TEXT)).toEqual([
      { text: 'Công ty đang cần tuyển 01 nhân sự.' },
      { title: 'Yêu cầu ứng viên', items: ['Nam, độ tuổi từ 25 đến 35', 'Trung thực'] },
      { title: 'Quyền lợi', items: ['Thu nhập trao đổi trực tiếp khi phỏng vấn'] },
      { text: 'Liên hệ ứng tuyển: Gửi CV qua email info@baolongscrap.vn' },
    ]);
  });

  it('keeps items that come before any heading', () => {
    expect(jobBlocks('- Một\n- Hai')).toEqual([{ items: ['Một', 'Hai'] }]);
  });

  it('renders headings as h3, items as list items and loses no line', () => {
    const html = renderToStaticMarkup(<JobDescription text={TEXT} />);
    expect(html).toBe(
      '<div class="viec-ta"><p>Công ty đang cần tuyển 01 nhân sự.</p>' +
        '<h3>Yêu cầu ứng viên</h3><ul><li>Nam, độ tuổi từ 25 đến 35</li><li>Trung thực</li></ul>' +
        '<h3>Quyền lợi</h3><ul><li>Thu nhập trao đổi trực tiếp khi phỏng vấn</li></ul>' +
        '<p>Liên hệ ứng tuyển: Gửi CV qua email info@baolongscrap.vn</p></div>'
    );
  });
});
