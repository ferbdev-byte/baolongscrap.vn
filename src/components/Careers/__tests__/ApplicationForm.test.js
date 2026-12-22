import { act } from 'react-dom/test-utils';
import { createRoot } from 'react-dom/client';
import ApplicationForm from '../ApplicationForm';

const POSITIONS = [
  { title: 'Nhân viên kho', department: 'Kho vận' },
  { title: 'Kế toán', department: 'Văn phòng' },
];
let host;
let root;
const $ = selector => host.querySelector(selector);

// React tracks a controlled field's value: set it through the native setter so onChange fires
function enter(el, value) {
  const proto = Object.getPrototypeOf(el);
  Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, value);
  el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
}

function chooseCv(name, bytes = 1) {
  const cv = $('[name=cv]');
  act(() => {
    Object.defineProperty(cv, 'files', {
      configurable: true,
      value: [new File(['x'], name)].map(f => Object.defineProperty(f, 'size', { value: bytes })),
    });
    cv.dispatchEvent(new Event('change', { bubbles: true }));
  });
}

async function submit() {
  await act(async () => {
    $('form').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    await new Promise(resolve => setTimeout(resolve, 0));
  });
}

async function fillAndSubmit({ withCv = true } = {}) {
  act(() => {
    enter($('[name=name]'), 'Nguyễn Văn A');
    enter($('[name=phone]'), '0900000001');
    enter($('[name=email]'), 'a@example.com');
    enter($('[name=position]'), 'Kế toán');
  });
  if (withCv) chooseCv('cv.pdf', 2048);
  await submit();
}

beforeAll(() => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
});
beforeEach(() => {
  host = document.body.appendChild(document.createElement('div'));
  root = createRoot(host);
  act(() =>
    root.render(
      <>
        <a href="#application-form" data-vi-tri="Kế toán">
          Ứng tuyển vị trí này
        </a>
        <ApplicationForm positions={POSITIONS} />
      </>
    )
  );
});
afterEach(() => {
  act(() => root.unmount());
  host.remove();
  delete global.fetch;
});

describe('application form on /careers', () => {
  it('labels every field, requires all but the CV, and limits the CV to PDF, DOC and DOCX', () => {
    const names = {
      name: 'Họ và tên (bắt buộc)',
      phone: 'Số điện thoại (bắt buộc)',
      email: 'Email (bắt buộc)',
      position: 'Vị trí ứng tuyển (bắt buộc)',
      cv: 'Tệp CV (không bắt buộc)',
    };
    for (const [name, label] of Object.entries(names)) {
      expect($(`[name=${name}]`)).toHaveAccessibleName(label);
    }
    for (const name of ['name', 'phone', 'email', 'position']) {
      expect($(`[name=${name}]`)).toBeRequired();
    }
    expect($('[name=cv]')).not.toBeRequired();
    expect($('[name=cv]')).toHaveAttribute('accept', '.pdf,.doc,.docx');
    expect($('[name=cv]')).toHaveAccessibleDescription('PDF, DOC hoặc DOCX, tối đa 5 MB');
    expect([...host.querySelectorAll('option')].map(o => [o.value, o.textContent])).toEqual([
      ['', 'Chọn vị trí'],
      ['Nhân viên kho', 'Nhân viên kho (Kho vận)'],
      ['Kế toán', 'Kế toán (Văn phòng)'],
    ]);
  });

  it('posts the same multipart fields to /api/careers and confirms in the status region', async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => ({ success: true }) });
    await fillAndSubmit();

    const [url, init] = global.fetch.mock.calls[0];
    expect(url).toBe('/api/careers');
    expect(init.method).toBe('POST');
    expect(Object.fromEntries(init.body)).toEqual({
      name: 'Nguyễn Văn A',
      email: 'a@example.com',
      phone: '0900000001',
      position: 'Kế toán',
      cv: expect.any(File),
    });
    expect($('[role=status]')).toHaveTextContent('Đã nhận hồ sơ của bạn');
    expect($('[role=status]')).toHaveTextContent('087.678.9252');
    expect(document.activeElement).toHaveTextContent('Đã nhận hồ sơ của bạn');
    expect($('form')).toBeNull();
  });

  it('sends an application without a CV', async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => ({ success: true }) });
    await fillAndSubmit({ withCv: false });
    expect([...global.fetch.mock.calls[0][1].body.keys()]).toEqual([
      'name',
      'email',
      'phone',
      'position',
    ]);
  });

  it.each([
    [{ ok: false, json: async () => ({ error: 'Email không hợp lệ.' }) }, 'Email không hợp lệ.'],
    [{ ok: false, json: async () => ({}) }, 'Có lỗi xảy ra. Vui lòng thử lại.'],
    [null, 'Không thể kết nối máy chủ. Vui lòng thử lại hoặc gọi: 087.678.9252'],
  ])(
    'shows the server answer or the offline message in an alert (%#)',
    async (response, message) => {
      global.fetch = response
        ? jest.fn().mockResolvedValue(response)
        : jest.fn().mockRejectedValue(new TypeError('offline'));
      await fillAndSubmit();

      expect($('[role=alert]')).toHaveTextContent(message);
      expect($('[role=status]')).toBeEmptyDOMElement();
      expect($('[name=name]')).toHaveValue('Nguyễn Văn A');
    }
  );

  it('checks the fields in Vietnamese before sending and puts the cursor on the first wrong one', async () => {
    global.fetch = jest.fn();
    act(() => enter($('[name=phone]'), '123'));
    await submit();

    expect(global.fetch).not.toHaveBeenCalled();
    expect($('[name=name]')).toHaveAccessibleDescription('Vui lòng nhập họ và tên.');
    expect($('[name=phone]')).toHaveAccessibleDescription(
      'Số điện thoại chưa đúng. Ví dụ: 0912 345 678.'
    );
    expect($('[name=email]')).toHaveAttribute('aria-invalid', 'true');
    expect($('[name=position]')).toHaveAccessibleDescription('Vui lòng chọn vị trí ứng tuyển.');
    expect($('[name=cv]')).not.toHaveAttribute('aria-invalid');
    expect(document.activeElement).toBe($('[name=name]'));
  });

  it('the CV picker reads in Vietnamese, names the chosen file and its size, and "Bỏ chọn" clears it', () => {
    const cv = $('[name=cv]');
    expect(host).not.toHaveTextContent(/Choose file|No file chosen/);
    expect($('label[for=nh-cv]')).toHaveTextContent('Kéo thả tệp CV vào đây hoặc chọn tệp');
    expect(cv).not.toHaveAttribute('tabindex');

    chooseCv('ho-so-nguyen-van-a.pdf', 120 * 1024);
    expect($('.nh-tep-ten')).toHaveTextContent('ho-so-nguyen-van-a.pdf');
    expect($('.nh-tep-co')).toHaveTextContent('PDF, 120 KB');
    expect(host).toHaveTextContent('Đã chọn tệp ho-so-nguyen-van-a.pdf, 120 KB.');

    act(() => host.querySelector('button[aria-label="Bỏ chọn tệp CV"]').click());
    expect($('.nh-tep')).toBeNull();
    expect(cv).toHaveValue('');
    expect(document.activeElement).toBe(cv);
    expect(host).toHaveTextContent('Đã bỏ chọn tệp.');
  });

  it.each([
    ['anh.jpg', 1024, 'Tệp CV phải là PDF, DOC hoặc DOCX.'],
    ['cv.docx', 5 * 1024 * 1024 + 1, 'Tệp CV lớn hơn 5 MB. Vui lòng chọn tệp nhỏ hơn.'],
  ])('refuses %s before sending', async (name, bytes, message) => {
    global.fetch = jest.fn();
    chooseCv(name, bytes);
    expect($('[name=cv]')).toHaveAttribute('aria-invalid', 'true');
    expect($('#nh-cv-loi')).toHaveTextContent(message);

    await fillAndSubmit({ withCv: false });
    expect(global.fetch).not.toHaveBeenCalled();
    expect(document.activeElement).toBe($('[name=cv]'));
  });

  it('the submit button is in sentence case', () => {
    expect($('button[type=submit]')).toHaveTextContent(/^Nộp hồ sơ$/);
  });

  it('an "Ứng tuyển vị trí này" link picks its position', () => {
    act(() => $('a[data-vi-tri]').click());
    expect($('[name=position]')).toHaveValue('Kế toán');
  });
});
