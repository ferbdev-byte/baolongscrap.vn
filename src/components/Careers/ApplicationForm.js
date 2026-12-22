'use client';

import { useEffect, useId, useState } from 'react';
import { COMPANY } from '@/src/data/localPages';

const EMPTY = { name: '', email: '', phone: '', position: '', cv: null };

/**
 * The application form on /careers. Same request as before the redesign: a multipart POST to /api/careers with name,
 * email, phone, position and the CV file. Links with data-vi-tri (the "Ứng tuyển vị trí này" anchors) pick the position.
 * method and action only matter before hydration: a submit then posts to the API instead of putting the fields in the URL.
 */
export default function ApplicationForm({ positions }) {
  const [formData, setFormData] = useState(EMPTY);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const hintId = `${useId()}-cv`;

  useEffect(() => {
    const pick = e => {
      const link = e.target.closest?.('a[data-vi-tri]');
      if (link) setFormData(prev => ({ ...prev, position: link.dataset.viTri }));
    };
    document.addEventListener('click', pick);
    return () => document.removeEventListener('click', pick);
  }, []);

  const handleInputChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = e => {
    setFormData(prev => ({ ...prev, cv: e.target.files[0] }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const form = e.currentTarget;
    setIsSubmitting(true);
    setSubmitError('');
    setSubmitSuccess(false);

    try {
      const fd = new FormData();
      fd.append('name', formData.name);
      fd.append('email', formData.email);
      fd.append('phone', formData.phone);
      fd.append('position', formData.position);
      if (formData.cv) {
        fd.append('cv', formData.cv);
      }

      const res = await fetch('/api/careers', {
        method: 'POST',
        body: fd,
      });

      const result = await res.json();

      if (!res.ok) {
        setSubmitError(result.error || 'Có lỗi xảy ra. Vui lòng thử lại.');
        return;
      }

      setSubmitSuccess(true);
      setFormData(EMPTY);
      form.reset(); // also clears the chosen CV, which React state does not control
    } catch {
      setSubmitError(
        `Không thể kết nối máy chủ. Vui lòng thử lại hoặc gọi: ${COMPANY.phoneDisplay}`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      className="mau"
      method="post"
      action="/api/careers"
      encType="multipart/form-data"
      onSubmit={handleSubmit}
      aria-label="Nộp hồ sơ ứng tuyển"
    >
      <label>
        <span>
          Họ và tên <span aria-hidden="true">*</span>
        </span>
        <input
          name="name"
          type="text"
          required
          autoComplete="name"
          value={formData.name}
          onChange={handleInputChange}
          placeholder="Vd: Nguyễn Văn A"
        />
      </label>
      <label>
        <span>
          Số điện thoại <span aria-hidden="true">*</span>
        </span>
        <input
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          value={formData.phone}
          onChange={handleInputChange}
          placeholder="Vd: 090.000.0000"
        />
      </label>
      <label>
        <span>
          Email liên hệ <span aria-hidden="true">*</span>
        </span>
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          value={formData.email}
          onChange={handleInputChange}
          placeholder="email@example.com"
        />
      </label>
      <label>
        <span>
          Vị trí ứng tuyển <span aria-hidden="true">*</span>
        </span>
        <select name="position" required value={formData.position} onChange={handleInputChange}>
          <option value="">-- Chọn vị trí --</option>
          {positions.map(title => (
            <option key={title} value={title}>
              {title}
            </option>
          ))}
          <option value="Khác">Vị trí khác</option>
        </select>
      </label>
      {/* The browser's own picker speaks the browser's language ("Choose file"): it stays, see-through, over a
          Vietnamese button and file name, so a click, Tab and the "required" bubble still land on the real input */}
      <label className="rong">
        <span>
          Đính kèm CV <span aria-hidden="true">*</span>
        </span>
        <span className="tep">
          <input
            name="cv"
            type="file"
            required
            accept=".pdf,.doc,.docx"
            onChange={handleFileChange}
            aria-describedby={hintId}
          />
          <span className="tep-hien" aria-hidden="true">
            <span className="nut nut-chanh">Chọn tệp CV</span>
            <span className="tep-ten">{formData.cv?.name || 'Chưa chọn tệp'}</span>
          </span>
        </span>
      </label>
      <p className="rong goi-y" id={hintId}>
        Hỗ trợ PDF, DOC, DOCX (tối đa 5 MB)
      </p>

      {submitError && (
        <p className="mau-loi" role="alert">
          {submitError}
        </p>
      )}
      <div className="rong" role="status">
        {submitSuccess && (
          <div className="mau-xong">
            <p>Gửi hồ sơ thành công!</p>
            <p>
              Cảm ơn bạn đã ứng tuyển. Khối nhân sự sẽ xem xét và phản hồi trong thời gian sớm nhất.
            </p>
          </div>
        )}
      </div>

      <button type="submit" disabled={isSubmitting} className="nut nut-chanh">
        {isSubmitting ? 'Đang gửi...' : 'Nộp hồ sơ'}
      </button>
    </form>
  );
}
