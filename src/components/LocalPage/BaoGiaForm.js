'use client';

import { useState } from 'react';
import { baoGiaBody, xacNhan } from '@/src/lib/baoGia';
import siteMetadata from '@/src/utils/siteMetaData';

/** "Nhận báo giá" on every service page (B100). It posts to /api/contact like the contact form, so the request lands in the same inbox. */
export default function BaoGiaForm({ serviceName, slug, types = [], phone }) {
  const [state, setState] = useState({ busy: false, error: '', done: null });

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const body = baoGiaBody(Object.fromEntries(new FormData(form)), serviceName, slug);
    if (body.error) return setState({ busy: false, error: body.error, done: null });
    setState({ busy: true, error: '', done: null });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || `Chưa gửi được. Vui lòng gọi ${phone}.`);
      form.reset();
      setState({ busy: false, error: '', done: xacNhan(body.name, phone) });
    } catch (error) {
      setState({
        busy: false,
        error: error.message || `Chưa gửi được. Vui lòng gọi ${phone}.`,
        done: null,
      });
    }
  }

  return (
    <form onSubmit={submit} className="mau" aria-label="Nhận báo giá">
      <h3>Nhận báo giá</h3>
      <label className="rong">
        Tên cơ sở (bắt buộc)
        <input
          name="coSo"
          required
          maxLength={120}
          autoComplete="organization"
          placeholder="Phòng khám, cửa hàng, xưởng, công ty..."
        />
      </label>
      <label>
        Loại hình
        {types.length ? (
          <select name="loaiHinh" defaultValue={types[0]}>
            {types.map(t => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        ) : (
          <input name="loaiHinh" maxLength={60} placeholder="Hộ gia đình, xưởng, doanh nghiệp..." />
        )}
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
      <label className="rong">
        Địa chỉ (bắt buộc)
        <input
          name="diaChi"
          required
          maxLength={200}
          autoComplete="street-address"
          placeholder="Số nhà, đường, phường hoặc xã"
        />
      </label>
      <label className="rong">
        Khối lượng ước tính
        <input name="khoiLuong" maxLength={100} placeholder="Ước lượng bằng kg, bao hoặc thùng" />
      </label>
      <p className="rong">Báo giá theo khối lượng. Thông tin chỉ dùng để liên hệ báo giá.</p>
      <div className="rong" aria-live="polite">
        {state.error && <p className="mau-loi">{state.error}</p>}
        {state.done && (
          <div role="status" className="mau-xong">
            <p>{state.done[0]}</p>
            <p>{state.done[1]}</p>
            <p>{state.done[2]}</p>
            <a
              href={siteMetadata.zalo || 'https://zalo.me/0876789252'}
              target="_blank"
              rel="noopener noreferrer"
              className="nut nut-chanh"
            >
              Nhắn Zalo
            </a>
          </div>
        )}
      </div>
      <button type="submit" disabled={state.busy} className="nut nut-chanh">
        {state.busy ? 'Đang gửi…' : 'Gửi yêu cầu báo giá'}
      </button>
    </form>
  );
}
