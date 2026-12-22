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
    description: 'Mô tả công việc:\n- Bốc xếp',
  },
  {
    id: 2,
    title: 'Kế toán',
    department: 'Văn phòng',
    location: 'An Giang',
    type: 'Toàn thời gian',
    urgent: false,
    description: 'Yêu cầu ứng viên:\n- Trung thực',
  },
];

let host;
let root;
const buttons = () => [...host.querySelectorAll('.loc button')];
const pressed = () =>
  buttons().map(
    b => `${b.firstChild.textContent} ${b.lastChild.textContent} ${b.getAttribute('aria-pressed')}`
  );
const shown = () =>
  [...host.querySelectorAll('.viec-ds > li')].filter(li => !li.hidden).map(li => li.firstChild.id);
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

describe('openings table on /careers', () => {
  it('sends every row with "Tất cả" pressed and hydrates without a mismatch', () => {
    const error = jest.spyOn(console, 'error');
    serveAndHydrate();
    expect(error).not.toHaveBeenCalled();
    expect(pressed()).toEqual(['Tất cả 2 true', 'Kho vận 1 false', 'Văn phòng 1 false']);
    expect(shown()).toEqual(['jd-1', 'jd-2']);
    expect([...host.querySelectorAll('summary .viec-ten')].map(el => el.textContent)).toEqual([
      'Bốc xếp',
      'Kế toán',
    ]);
  });

  it('hides the other departments after a click, and "Tất cả" brings them back', () => {
    serveAndHydrate();
    click('Văn phòng');
    expect(shown()).toEqual(['jd-2']);
    expect(pressed()).toEqual(['Tất cả 2 false', 'Kho vận 1 false', 'Văn phòng 1 true']);
    click('Tất cả');
    expect(shown()).toEqual(['jd-1', 'jd-2']);
  });

  it('opens the posting an old link points at, and only that one', () => {
    window.location.hash = '#jd-2';
    serveAndHydrate();
    expect([...host.querySelectorAll('details')].map(d => d.open)).toEqual([false, true]);
  });

  it('gives each posting a link to the form that names its position', () => {
    serveAndHydrate();
    const links = [...host.querySelectorAll('a[data-vi-tri]')];
    expect(links.map(a => [a.getAttribute('href'), a.dataset.viTri])).toEqual([
      ['#application-form', 'Bốc xếp'],
      ['#application-form', 'Kế toán'],
    ]);
  });

  it('prints a deadline only for a posting that has one', () => {
    serveAndHydrate();
    const notes = [...host.querySelectorAll('.viec-mo')].map(
      m => m.querySelector('.viec-han')?.textContent ?? null
    );
    expect(notes).toEqual(['Tuyển gấpHạn nộp: 31/12/2025', null]);
  });
});
