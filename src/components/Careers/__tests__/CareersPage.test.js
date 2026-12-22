// the Node build: jsdom would pick the browser one, which needs TextEncoder
import { renderToStaticMarkup } from 'react-dom/server.node';
import CareersPage from '@/src/app/careers/page';
import { metadata } from '@/src/app/careers/layout';

let page;
beforeAll(() => {
  page = document.createElement('div');
  page.innerHTML = renderToStaticMarkup(<CareersPage />);
});

describe('/careers server HTML', () => {
  it('keeps the old anchors and the demo ones', () => {
    for (const id of [
      'positions',
      'jd-1',
      'jd-2',
      'application-form',
      'vi-tri',
      'mot-ngay',
      'quy-trinh',
      'nop-ho-so',
      'hoi-dap',
    ]) {
      expect(page.querySelector(`#${id}`)).not.toBeNull();
    }
    expect(page.querySelector('#application-form form')).not.toBeNull();
    const targets = [...page.querySelectorAll('a[href^="#"]')].map(a => a.getAttribute('href'));
    for (const href of new Set(targets)) expect(page.querySelector(href)).not.toBeNull();
  });

  it('has one meaningful h1 and the big word drawn with a separate hook', () => {
    const h1s = page.querySelectorAll('h1');
    expect(h1s).toHaveLength(1);
    expect(h1s[0].querySelector('.sr-only')).toHaveTextContent('Tuyển dụng tại Bảo Long Scrap');
    expect(h1s[0].querySelector('.co-hoi')).toHaveTextContent(/^Ê$/);
    expect(h1s[0]).not.toHaveTextContent('Ể');
  });

  it('sends every posting, the FAQ and the real phone number in the HTML', () => {
    expect(page).toHaveTextContent('Phối hợp với các bộ phận để đảm bảo công việc');
    expect(page).toHaveTextContent('Hỗ trợ ăn trưa và cấp phát đầy đủ đồ bảo hộ lao động.');
    expect(page.querySelectorAll('.hoi-ds details')).toHaveLength(6);
    expect(page).toHaveTextContent('087.678.9252');
    expect(page.querySelector('a[href="tel:+84876789252"]')).not.toBeNull();
    expect(page).not.toHaveTextContent(/Nộp Hồ Sơ|Choose file/);
  });

  it('keeps the page metadata', () => {
    expect(metadata.title).toBe('Tuyển dụng tại Rạch Giá, An Giang');
    expect(metadata.alternates).toEqual({ canonical: '/careers' });
  });
});
