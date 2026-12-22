import { act } from 'react-dom/test-utils';
import { createRoot } from 'react-dom/client';
import ApplicationForm from '../ApplicationForm';

const POSITIONS = ['Nhân viên kho', 'Kế toán'];
let host;
let root;
const $ = selector => host.querySelector(selector);

// React tracks a controlled field's value: set it through the native setter so onChange fires
function enter(el, value) {
  const proto = Object.getPrototypeOf(el);
  Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, value);
  el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
}

async function fillAndSubmit() {
  act(() => {
    enter($('[name=name]'), 'Nguyễn Văn A');
    enter($('[name=phone]'), '0900000001');
    enter($('[name=email]'), 'a@example.com');
    enter($('[name=position]'), 'Kế toán');
    Object.defineProperty($('[name=cv]'), 'files', {
      value: [new File(['x'], 'cv.pdf', { type: 'application/pdf' })],
    });
    $('[name=cv]').dispatchEvent(new Event('change', { bubbles: true }));
  });
  await act(async () => {
    $('form').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    await new Promise(resolve => setTimeout(resolve, 0));
  });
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
  it('keeps its labels, every field required and the CV limited to PDF, DOC and DOCX', () => {
    const names = {
      name: 'Họ và tên',
      phone: 'Số điện thoại',
      email: 'Email liên hệ',
      position: 'Vị trí ứng tuyển',
      cv: 'Đính kèm CV',
    };
    for (const [name, label] of Object.entries(names)) {
      expect($(`[name=${name}]`)).toBeRequired();
      expect($(`[name=${name}]`)).toHaveAccessibleName(label);
    }
    expect($('[name=cv]')).toHaveAttribute('accept', '.pdf,.doc,.docx');
    expect($('[name=cv]')).toHaveAccessibleDescription('Hỗ trợ PDF, DOC, DOCX (tối đa 5 MB)');
    expect([...host.querySelectorAll('option')].map(o => o.value)).toEqual([
      '',
      ...POSITIONS,
      'Khác',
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
    expect($('[role=status]')).toHaveTextContent('Gửi hồ sơ thành công!');
    expect($('[name=name]')).toHaveValue('');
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

  it('the CV picker reads in Vietnamese and names the chosen file; the real input stays labelled and reachable', () => {
    const cv = $('[name=cv]');
    expect(host).not.toHaveTextContent(/Choose file|No file chosen/);
    expect($('.tep-hien')).toHaveTextContent('Chọn tệp CV');
    expect($('.tep-ten')).toHaveTextContent('Chưa chọn tệp');
    expect(cv).toHaveAccessibleName('Đính kèm CV');
    expect(cv).not.toHaveAttribute('tabindex');
    act(() => {
      Object.defineProperty(cv, 'files', {
        value: [new File(['x'], 'ho-so-nguyen-van-a.pdf', { type: 'application/pdf' })],
      });
      cv.dispatchEvent(new Event('change', { bubbles: true }));
    });
    expect($('.tep-ten')).toHaveTextContent('ho-so-nguyen-van-a.pdf');
  });

  it('the submit button is in sentence case', () => {
    expect($('button[type=submit]')).toHaveTextContent(/^Nộp hồ sơ$/);
  });

  it('an "Ứng tuyển vị trí này" link picks its position', () => {
    act(() => $('a[data-vi-tri]').click());
    expect($('[name=position]')).toHaveValue('Kế toán');
  });
});
