'use client';

import { useState } from 'react';
import { lienHeBody } from '@/src/lib/lienHe';
import { COMPANY, LOCAL_PAGES } from '@/src/data/localPages';

const failed = `Chưa gửi được. Vui lòng gọi ${COMPANY.phoneDisplay}.`;

/** The /contact form. It posts to /api/contact like the quote form on the service pages, so messages land in the same inbox. */
export default function ContactForm() {
  const [state, setState] = useState({ busy: false, error: '', done: '' });

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const body = lienHeBody(Object.fromEntries(new FormData(form)));
    if (body.error) return setState({ busy: false, error: body.error, done: '' });
    setState({ busy: true, error: '', done: '' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || failed);
      form.reset();
      setState({ busy: false, error: '', done: body.name });
    } catch (error) {
      setState({ busy: false, error: error.message || failed, done: '' });
    }
  }

  return (
    <form onSubmit={submit} className="mau" aria-label="Gửi lời nhắn" noValidate>
      <h3>Gửi lời nhắn</h3>
      <label>
        Tên của bạn hoặc tên cơ sở (bắt buộc)
        <input name="ten" required maxLength={120} autoComplete="name" />
      </label>
      <label>
        Số điện thoại (bắt buộc)
        <input
          name="sdt"
          required
          type="tel"
          inputMode="tel"
          maxLength={20}
          autoComplete="tel"
          placeholder="090.000.0000"
        />
      </label>
      <label>
        Email (không bắt buộc)
        <input name="email" type="email" maxLength={120} autoComplete="email" />
      </label>
      <label>
        Cần hỏi về
        <select name="dichVu" defaultValue={LOCAL_PAGES[0].footerLabel}>
          {LOCAL_PAGES.map(page => (
            <option key={page.slug} value={page.footerLabel}>
              {page.footerLabel}
            </option>
          ))}
          <option value="Xử lý chất thải y tế nguy hại">Xử lý chất thải y tế nguy hại</option>
          <option value="Việc khác">Việc khác</option>
        </select>
      </label>
      <label className="rong">
        Nội dung (bắt buộc)
        <textarea
          name="noiDung"
          required
          rows={5}
          maxLength={2000}
          placeholder="Loại hàng, khối lượng ước tính, địa điểm và thời gian thuận tiện"
        />
      </label>
      <p className="rong">Thông tin chỉ dùng để liên hệ lại với bạn.</p>
      <div className="rong" aria-live="polite">
        {state.error && <p className="mau-loi">{state.error}</p>}
        {state.done && (
          <div role="status" className="mau-xong">
            <p>Đã nhận lời nhắn của {state.done}.</p>
            <p>Chúng tôi sẽ gọi lại trong giờ làm việc, thứ 2 đến thứ 7.</p>
            <p>Cần gấp, gọi hoặc nhắn Zalo {COMPANY.phoneDisplay}.</p>
          </div>
        )}
      </div>
      <button type="submit" disabled={state.busy} className="nut nut-chanh">
        {state.busy ? 'Đang gửi…' : 'Gửi lời nhắn'}
      </button>
    </form>
  );
}
