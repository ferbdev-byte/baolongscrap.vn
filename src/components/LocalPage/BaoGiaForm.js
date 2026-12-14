'use client';

import { useState } from 'react';
import { baoGiaBody } from '@/src/lib/baoGia';

const O = 'w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-ring focus:border-primary transition-all';
const NHAN = 'block text-left text-white font-medium mb-2';

/** "Nhận báo giá" on every service page (B100). It posts to /api/contact like the contact form, so the request lands in the same inbox. */
export default function BaoGiaForm({ serviceName, slug, types = [], phone }) {
  const [state, setState] = useState({ busy: false, error: '', done: '' });

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const body = baoGiaBody(Object.fromEntries(new FormData(form)), serviceName, slug);
    if (body.error) return setState({ busy: false, error: body.error, done: '' });
    setState({ busy: true, error: '', done: '' });
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || `Chưa gửi được. Vui lòng gọi ${phone}.`);
      form.reset();
      setState({ busy: false, error: '', done: 'Đã nhận yêu cầu. Chúng tôi sẽ gọi lại để báo giá theo khối lượng.' });
    } catch (error) {
      setState({ busy: false, error: error.message || `Chưa gửi được. Vui lòng gọi ${phone}.`, done: '' });
    }
  }

  return (
    <form onSubmit={submit} className="mx-auto grid max-w-3xl grid-cols-1 gap-4 pt-4 text-left md:grid-cols-2" aria-label="Nhận báo giá">
      <h3 className="heading-lg !text-2xl md:col-span-2">Nhận báo giá</h3>
      <label className="md:col-span-2">
        <span className={NHAN}>Tên cơ sở *</span>
        <input name="coSo" required maxLength={120} className={O} placeholder="Ví dụ: Phòng khám, nha khoa, cửa hàng, công ty..." />
      </label>
      <label>
        <span className={NHAN}>Loại hình</span>
        {types.length ? (
          <select name="loaiHinh" className={O} defaultValue={types[0]}>
            {types.map(t => <option key={t} value={t} className="bg-slate-800">{t}</option>)}
          </select>
        ) : (
          <input name="loaiHinh" maxLength={60} className={O} placeholder="Hộ gia đình, xưởng, doanh nghiệp..." />
        )}
      </label>
      <label>
        <span className={NHAN}>Số điện thoại *</span>
        <input name="sdt" required inputMode="tel" maxLength={20} className={O} placeholder="0900 000 000" />
      </label>
      <label className="md:col-span-2">
        <span className={NHAN}>Địa chỉ *</span>
        <input name="diaChi" required maxLength={200} className={O} placeholder="Số nhà, đường, phường hoặc xã" />
      </label>
      <label className="md:col-span-2">
        <span className={NHAN}>Khối lượng ước tính</span>
        <input name="khoiLuong" maxLength={100} className={O} placeholder="Ví dụ: khoảng 5 kg mỗi tháng" />
      </label>
      <p className="text-sm text-slate-300 md:col-span-2">Báo giá theo khối lượng. Thông tin chỉ dùng để liên hệ báo giá.</p>
      <div className="md:col-span-2" aria-live="polite">
        {state.error && <p className="text-red-400">{state.error}</p>}
        {state.done && <p className="text-primary">{state.done}</p>}
      </div>
      <button type="submit" disabled={state.busy} className="btn btn-cta btn-lg md:col-span-2">
        {state.busy ? 'Đang gửi…' : 'Gửi yêu cầu báo giá'}
      </button>
    </form>
  );
}
