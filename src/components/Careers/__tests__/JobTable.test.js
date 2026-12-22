import { act } from 'react-dom/test-utils';
import { hydrateRoot } from 'react-dom/client';
// the Node build: jsdom would pick the browser one, which needs TextEncoder
import { renderToString } from 'react-dom/server.node';
import JobTable from '../JobTable';

const JOBS = [
  {
    id: 1,
    title: 'Bốc xếp',
    department: 'Kho vận',
    location: 'An Giang',
    type: 'Toàn thời gian',
    deadline: '31/12/2025',
    urgent: true,
    lists: [['Mô tả công việc', ['Bốc xếp']]],
  },
  {
    id: 2,
    title: 'Kế toán',
    department: 'Văn phòng',
    location: 'An Giang',
    type: 'Toàn thời gian',
    urgent: false,
    intro: 'Công ty đang cần tuyển 01 nhân sự.',
    lists: [['Yêu cầu ứng viên', ['Trung thực']]],
    cvByEmail: true,
  },
];

let host;
let root;
const buttons = () => [...host.querySelectorAll('.vt-loc button')];
const pressed = () =>
  buttons().map(
    b => `${b.firstChild.textContent} ${b.lastChild.textContent} ${b.getAttribute('aria-pressed')}`
  );
const shown = () =>
  [...host.querySelectorAll('.vt-ds > li')]
    .filter(li => !li.hasAttribute('inert'))
    .map(li => li.id);
const expanded = () =>
  [...host.querySelectorAll('.vt-mo')].map(b => b.getAttribute('aria-expanded'));
const click = name =>
  act(() =>
    buttons()
      .find(b => b.firstChild.textContent === name)
      .click()
  );

// what the page does: server HTML first, then React takes it over
function serveAndHydrate() {
  host = document.body.appendChild(document.createElement('div'));
  host.innerHTML = renderToString(<JobTable jobs={JOBS} />);
  act(() => {
    root = hydrateRoot(host, <JobTable jobs={JOBS} />);
  });
}

beforeAll(() => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
});
afterEach(() => {
  act(() => root.unmount());
  host.remove();
  window.location.hash = '';
  jest.restoreAllMocks();
});

describe('openings on /careers', () => {
  it('sends every row and posting with "Tất cả" pressed and hydrates without a mismatch', () => {
    const error = jest.spyOn(console, 'error');
    serveAndHydrate();
    expect(error).not.toHaveBeenCalled();
    expect(pressed()).toEqual(['Tất cả 2 true', 'Kho vận 1 false', 'Văn phòng 1 false']);
    expect(shown()).toEqual(['jd-1', 'jd-2']);
    expect([...host.querySelectorAll('.vt-ten')].map(el => el.textContent)).toEqual([
      'Bốc xếp',
      'Kế toán',
    ]);
    expect(host).toHaveTextContent('Công ty đang cần tuyển 01 nhân sự.');
    expect([...host.querySelectorAll('.vt-nhan')].map(el => el.textContent)).toEqual([
      'Mô tả công việc',
      'Yêu cầu ứng viên',
    ]);
  });

  it('folds the other departments away after a click, and "Tất cả" brings them back', () => {
    serveAndHydrate();
    const error = jest.spyOn(console, 'error');
    click('Văn phòng');
    expect(error).not.toHaveBeenCalled(); // React takes inert="" without a warning
    expect(shown()).toEqual(['jd-2']);
    expect(host.querySelector('#jd-1')).toHaveClass('vt-an');
    expect(pressed()).toEqual(['Tất cả 2 false', 'Kho vận 1 false', 'Văn phòng 1 true']);
    expect(host.querySelector('.vt-bao')).toHaveTextContent(
      'Đang hiện 1 vị trí, bộ phận Văn phòng'
    );
    click('Tất cả');
    expect(shown()).toEqual(['jd-1', 'jd-2']);
    expect(host.querySelector('.vt-bao')).toHaveTextContent(/^Đang hiện 2 vị trí$/);
  });

  it('a row button opens and closes its posting', () => {
    serveAndHydrate();
    expect(expanded()).toEqual(['false', 'false']);
    const second = host.querySelectorAll('.vt-mo')[1];
    expect(second).toHaveAttribute('aria-controls', 'vt-ct-2');
    act(() => second.click());
    expect(expanded()).toEqual(['false', 'true']);
    expect(host.querySelector('#jd-2')).toHaveClass('mo');
    act(() => second.click());
    expect(expanded()).toEqual(['false', 'false']);
  });

  it('opens the posting an old link points at, and only that one', () => {
    window.location.hash = '#jd-2';
    serveAndHydrate();
    expect(expanded()).toEqual(['false', 'true']);
  });

  it('gives each posting a link to the form that names its position', () => {
    serveAndHydrate();
    const links = [...host.querySelectorAll('a[data-vi-tri]')];
    expect(links.map(a => [a.getAttribute('href'), a.dataset.viTri])).toEqual([
      ['#application-form', 'Bốc xếp'],
      ['#application-form', 'Kế toán'],
    ]);
    expect(host.querySelector('#jd-2 a[href^="mailto:"]')).toHaveTextContent(
      'info@baolongscrap.vn'
    );
    expect(host.querySelector('#jd-1 a[href^="mailto:"]')).toBeNull();
  });

  it('prints a deadline only for a posting that has one', () => {
    serveAndHydrate();
    const notes = [...host.querySelectorAll('.vt-phu')].map(
      m => m.querySelector('.vt-han')?.textContent ?? null
    );
    expect(notes).toEqual(['Hạn nộp: 31/12/2025', null]);
  });
});
