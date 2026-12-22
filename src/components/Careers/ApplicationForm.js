'use client';

import { useEffect, useRef, useState } from 'react';
import { COMPANY } from '@/src/data/localPages';

const EMPTY = { name: '', phone: '', email: '', position: '' };
const MAX_CV = 5 * 1024 * 1024; // the limit of /api/careers
const ID = { name: 'nh-ten', phone: 'nh-dt', email: 'nh-email', position: 'nh-vt', cv: 'nh-cv' };

/** The Vietnamese error for a field, '' when it is fine. cv is a File or null and may be left out. */
function check(field, value) {
  const v = typeof value === 'string' ? value.trim() : value;
  if (field === 'name') return v ? '' : 'Vui lòng nhập họ và tên.';
  if (field === 'phone') {
    if (!v) return 'Vui lòng nhập số điện thoại.';
    return /^(0\d{9}|\+84\d{9})$/.test(v.replace(/[\s.-]/g, ''))
      ? ''
      : 'Số điện thoại chưa đúng. Ví dụ: 0912 345 678.';
  }
  if (field === 'email') {
    if (!v) return 'Vui lòng nhập email.';
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Email chưa đúng. Ví dụ: ten@gmail.com.';
  }
  if (field === 'position') return v ? '' : 'Vui lòng chọn vị trí ứng tuyển.';
  if (!v) return '';
  if (!/\.(pdf|docx?)$/i.test(v.name)) return 'Tệp CV phải là PDF, DOC hoặc DOCX.';
  return v.size > MAX_CV ? 'Tệp CV lớn hơn 5 MB. Vui lòng chọn tệp nhỏ hơn.' : '';
}

const size = n =>
  n < 1048576
    ? `${Math.max(1, Math.round(n / 1024))} KB`
    : `${(n / 1048576).toFixed(1).replace('.', ',')} MB`;

/**
 * The application form on /careers: a multipart POST to /api/careers with name, email, phone, position and, if chosen,
 * the CV. Errors show under each field in Vietnamese; the CV picker is the real file input, visually hidden but
 * focusable, under a Vietnamese drop zone. Links with data-vi-tri ("Ứng tuyển vị trí này") pick the position.
 * method and action only matter before hydration: a submit then posts to the API instead of putting the fields in the URL.
 */
export default function ApplicationForm({ positions }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [cv, setCv] = useState(null);
  const [cvNote, setCvNote] = useState('');
  const [dragging, setDragging] = useState(false);
  const [done, setDone] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const typed = useRef(new Set());
  const nameRef = useRef(null);
  const cvRef = useRef(null);
  const doneRef = useRef(null);

  const showError = (field, error) => setErrors(prev => ({ ...prev, [field]: error }));

  useEffect(() => {
    const pick = e => {
      const link = e.target.closest?.('a[data-vi-tri]');
      const position = link?.dataset.viTri;
      if (!positions.some(p => p.title === position)) return;
      setDone(false);
      setValues(prev => ({ ...prev, position }));
      setErrors(prev => ({ ...prev, position: '' }));
      // after the jump to #application-form and React's render: the cursor waits in the first field
      requestAnimationFrame(() => nameRef.current?.focus({ preventScroll: true }));
    };
    document.addEventListener('click', pick);
    return () => document.removeEventListener('click', pick);
  }, [positions]);

  useEffect(() => {
    if (done) doneRef.current?.focus();
  }, [done]);

  const handleChange = e => {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: value }));
    if (name === 'position') showError(name, check(name, value));
    else {
      typed.current.add(name);
      if (errors[name] && !check(name, value)) showError(name, '');
    }
  };

  // only once something was typed: tabbing through an empty form shows no errors
  const handleBlur = e => {
    const { name, value } = e.target;
    if (typed.current.has(name)) showError(name, check(name, value));
  };

  const chooseCv = (file, announce = true) => {
    const error = check('cv', file);
    setCv(file || null);
    showError('cv', error);
    if (announce) {
      setCvNote(
        error || (file ? `Đã chọn tệp ${file.name}, ${size(file.size)}.` : 'Đã bỏ chọn tệp.')
      );
    }
  };

  const clearCv = () => {
    cvRef.current.value = '';
    chooseCv(null);
    cvRef.current.focus();
  };

  const hasFiles = e => [...(e.dataTransfer?.types || [])].includes('Files');
  const handleDrop = e => {
    setDragging(false);
    let files = e.dataTransfer.files;
    if (!files.length) return;
    e.preventDefault();
    if (files.length > 1) {
      // the field takes one file
      const one = new DataTransfer();
      one.items.add(files[0]);
      files = one.files;
    }
    cvRef.current.files = files;
    chooseCv(files[0]);
  };

  const reset = () => {
    setValues(EMPTY);
    setErrors({});
    setCv(null);
    setCvNote('');
    typed.current.clear();
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const found = Object.fromEntries(
      Object.keys(ID).map(field => [field, check(field, field === 'cv' ? cv : values[field])])
    );
    setErrors(found);
    const first = Object.keys(ID).find(field => found[field]);
    if (first) {
      document.getElementById(ID[first]).focus();
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');
    try {
      const fd = new FormData();
      fd.append('name', values.name.trim());
      fd.append('email', values.email.trim());
      fd.append('phone', values.phone.trim());
      fd.append('position', values.position);
      if (cv) fd.append('cv', cv);

      const res = await fetch('/api/careers', { method: 'POST', body: fd });
      const result = await res.json();
      if (!res.ok) {
        setSubmitError(result.error || 'Có lỗi xảy ra. Vui lòng thử lại.');
        return;
      }
      reset();
      setDone(true);
    } catch {
      setSubmitError(
        `Không thể kết nối máy chủ. Vui lòng thử lại hoặc gọi: ${COMPANY.phoneDisplay}`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const describe = field => ({
    id: ID[field],
    name: field,
    'aria-describedby': `${ID[field]}-loi`,
    'aria-invalid': errors[field] ? true : undefined,
    onChange: handleChange,
    onBlur: handleBlur,
  });
  const errorOf = field =>
    errors[field] && (
      <p className="nh-loi" id={`${ID[field]}-loi`}>
        {errors[field]}
      </p>
    );
  const label = (field, text, optional) => (
    <label className="nh-nhan" htmlFor={ID[field]}>
      {text} <span className="nh-phu">{optional ? '(không bắt buộc)' : '(bắt buộc)'}</span>
    </label>
  );

  return (
    <>
      {!done && (
        <form
          className="nh-mau"
          method="post"
          action="/api/careers"
          encType="multipart/form-data"
          noValidate
          onSubmit={handleSubmit}
          aria-label="Nộp hồ sơ ứng tuyển"
        >
          <div className="nh-o nh-rong">
            {label('name', 'Họ và tên')}
            <input
              {...describe('name')}
              ref={nameRef}
              type="text"
              required
              autoComplete="name"
              placeholder="Ví dụ: Nguyễn Văn An"
              value={values.name}
            />
            {errorOf('name')}
          </div>
          <div className="nh-o">
            {label('phone', 'Số điện thoại')}
            <input
              {...describe('phone')}
              type="tel"
              inputMode="tel"
              required
              autoComplete="tel"
              placeholder="Ví dụ: 0912 345 678"
              value={values.phone}
            />
            {errorOf('phone')}
          </div>
          <div className="nh-o">
            {label('email', 'Email')}
            <input
              {...describe('email')}
              type="email"
              required
              autoComplete="email"
              placeholder="Ví dụ: ten@gmail.com"
              value={values.email}
            />
            {errorOf('email')}
          </div>
          <div className="nh-o nh-rong">
            {label('position', 'Vị trí ứng tuyển')}
            <select {...describe('position')} required value={values.position}>
              <option value="">Chọn vị trí</option>
              {positions.map(({ title, department }) => (
                <option key={title} value={title}>
                  {title} ({department})
                </option>
              ))}
            </select>
            {errorOf('position')}
          </div>

          {/* The browser's own picker speaks the browser's language ("Choose file"): the real input stays in the
              tab order, visually hidden, and the label below opens it */}
          <div
            className={`nh-o nh-rong nh-cv${dragging ? ' nh-keo' : ''}`}
            onDragOver={e => {
              if (!hasFiles(e)) return;
              e.preventDefault();
              e.dataTransfer.dropEffect = 'copy';
              setDragging(true);
            }}
            onDragLeave={e => {
              if (!e.currentTarget.contains(e.relatedTarget)) setDragging(false);
            }}
            onDrop={handleDrop}
          >
            <span className="nh-nhan" id="nh-cv-nhan">
              Tệp CV <span className="nh-phu">(không bắt buộc)</span>
            </span>
            <input
              ref={cvRef}
              className="sr-only"
              id={ID.cv}
              name="cv"
              type="file"
              accept=".pdf,.doc,.docx"
              aria-labelledby="nh-cv-nhan"
              aria-describedby="nh-cv-goi nh-cv-tt nh-cv-loi"
              aria-invalid={errors.cv ? true : undefined}
              onChange={e => chooseCv(e.target.files[0])}
            />
            {cv ? (
              <div className="nh-tep">
                <span className="nh-tep-hinh" aria-hidden="true" />
                <span className="nh-tep-tt" id="nh-cv-tt">
                  <b className="nh-tep-ten" title={cv.name}>
                    {cv.name}
                  </b>
                  <span className="nh-tep-co">
                    {/\.([^.]+)$/.exec(cv.name)?.[1].toUpperCase() ?? 'Tệp'}, {size(cv.size)}
                  </span>
                </span>
                <button
                  className="nh-bo"
                  type="button"
                  aria-label="Bỏ chọn tệp CV"
                  onClick={clearCv}
                >
                  Bỏ chọn
                </button>
              </div>
            ) : (
              <label className="nh-tha" htmlFor={ID.cv}>
                <span className="nh-tha-hinh" aria-hidden="true" />
                <span className="nh-tha-chu">
                  Kéo thả tệp CV vào đây hoặc <b>chọn tệp</b>
                </span>
                <span className="nh-tha-goi" id="nh-cv-goi">
                  PDF, DOC hoặc DOCX, tối đa 5 MB
                </span>
              </label>
            )}
            {errorOf('cv')}
            <p className="sr-only" aria-live="polite">
              {cvNote}
            </p>
          </div>

          {submitError && (
            <p className="nh-loi nh-rong" role="alert">
              {submitError}
            </p>
          )}
          <div className="nh-gui nh-rong">
            <button type="submit" disabled={isSubmitting} className="nut nut-chanh">
              {isSubmitting ? 'Đang gửi...' : 'Nộp hồ sơ'}
            </button>
            <p className="nh-rieng">Thông tin chỉ dùng để liên hệ tuyển dụng.</p>
          </div>
        </form>
      )}
      <div role="status">
        {done && (
          <div className="nh-xong">
            <span className="nh-xong-hinh" aria-hidden="true" />
            <h3 className="nh-xong-tieu" tabIndex={-1} ref={doneRef}>
              Đã nhận hồ sơ của bạn
            </h3>
            <p>
              Cảm ơn bạn đã ứng tuyển. Bộ phận tuyển dụng của {COMPANY.name} sẽ xem hồ sơ và liên hệ
              lại với bạn.
            </p>
            <p>
              Cần hỏi nhanh, gọi{' '}
              <a className="nh-so" href={`tel:${COMPANY.phoneIntl}`}>
                {COMPANY.phoneDisplay}
              </a>
              .
            </p>
            <button
              className="nut nh-lai"
              type="button"
              onClick={() => {
                setDone(false);
                requestAnimationFrame(() => nameRef.current?.focus());
              }}
            >
              Nộp hồ sơ khác
            </button>
          </div>
        )}
      </div>
    </>
  );
}
