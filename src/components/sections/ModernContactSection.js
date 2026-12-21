'use client';
import { useState, useEffect, useId, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AtSign,
  Biohazard,
  CalendarClock,
  Check,
  ChevronsUpDown,
  CircleCheckBig,
  FileX2,
  Hammer,
  Headset,
  LoaderCircle,
  LockKeyhole,
  MapPinned,
  MessagesSquare,
  Navigation,
  PhoneCall,
  Recycle,
  SendHorizontal,
  TriangleAlert,
} from 'lucide-react';
import { Reveal, RevealItem } from '../UI/Reveal';
import IconTile from '../UI/IconTile';
import { cx } from '@/src/utils';

// The four services with their own page come first, so a visitor can ask a quote for any of them
const SERVICES = [
  { label: 'Thu mua phế liệu', icon: Recycle },
  { label: 'Tiêu hủy giấy', icon: FileX2 },
  { label: 'Phá dỡ, hàng thanh lý', icon: Hammer },
  { label: 'Thu gom chất thải y tế', icon: Biohazard },
  { label: 'Xử lý chất thải nguy hại', icon: Biohazard },
];

const CONTACT_INFO = [
  {
    icon: MapPinned,
    title: 'Địa chỉ thu mua',
    content: 'A17-36A Khu Nam An Hòa',
    subContent: 'Phường Rạch Giá, Tỉnh An Giang',
    href: 'https://www.google.com/maps/search/?api=1&query=A17-36A+Khu+Nam+An+H%C3%B2a+R%E1%BA%A1ch+Gi%C3%A1',
    action: 'Chỉ đường',
    actionIcon: Navigation,
  },
  {
    icon: AtSign,
    title: 'Email liên hệ',
    content: 'info@baolongscrap.vn',
    subContent: 'Phản hồi trong vòng 24h',
    href: 'mailto:info@baolongscrap.vn',
    action: 'Gửi email',
  },
  {
    icon: PhoneCall,
    // no "24/7": the card beside it says T2-T7 8:00-17:00, and nothing on the site backs round-the-clock service
    title: 'Hotline & Zalo',
    content: '(+84) 876 789 252',
    subContent: 'Gọi hoặc nhắn Zalo để được báo giá',
    href: 'tel:0876789252',
    action: 'Gọi ngay',
  },
  {
    icon: CalendarClock,
    title: 'Giờ làm việc',
    content: 'Thứ 2 - Thứ 7',
    subContent: '8:00 Sáng - 5:00 Chiều',
  },
];

const FIELD =
  'w-full rounded-xl border bg-white/5 px-4 py-3.5 font-medium text-foreground outline-none transition-all duration-300 placeholder:text-muted-foreground';
const fieldState = (invalid, focused) =>
  invalid
    ? 'border-destructive/70 focus:ring-2 focus:ring-destructive/30'
    : focused
      ? 'border-primary ring-2 ring-ring/30'
      : 'border-white/10 hover:border-white/25';

function FieldError({ id, children }) {
  return (
    <p
      id={id}
      role="alert"
      className="flex items-center gap-1.5 pl-1 text-sm font-medium text-destructive"
    >
      <TriangleAlert className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
      {children}
    </p>
  );
}

export default function ModernContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

  const [status, setStatus] = useState({
    loading: false,
    success: false,
    error: null,
  });

  const [fieldErrors, setFieldErrors] = useState({});
  const [touchedFields, setTouchedFields] = useState({});
  const [focusedField, setFocusedField] = useState(null);
  const [isServiceDropdownOpen, setIsServiceDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close the service dropdown on outside click or Escape
  useEffect(() => {
    const handleClickOutside = event => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsServiceDropdownOpen(false);
      }
    };
    const handleKey = event => event.key === 'Escape' && setIsServiceDropdownOpen(false);
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const uniqueId = useId();
  const nameId = `${uniqueId}-name`;
  const emailId = `${uniqueId}-email`;
  const phoneId = `${uniqueId}-phone`;
  const serviceId = `${uniqueId}-service`;
  const messageId = `${uniqueId}-message`;

  const validateField = (name, value) => {
    const errors = {};
    switch (name) {
      case 'name':
        if (!value.trim()) errors.name = 'Vui lòng nhập họ tên';
        else if (value.trim().length < 2) errors.name = 'Họ tên phải có ít nhất 2 ký tự';
        break;
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!value.trim()) errors.email = 'Vui lòng nhập email';
        else if (!emailRegex.test(value)) errors.email = 'Email không hợp lệ';
        break;
      case 'phone':
        const phoneRegex = /^[0-9]{10,11}$/;
        if (!value.trim()) errors.phone = 'Vui lòng nhập số điện thoại';
        else if (!phoneRegex.test(value.replace(/\s/g, '')))
          errors.phone = 'Số điện thoại không hợp lệ (10-11 chữ số)';
        break;
      case 'service':
        if (!value) errors.service = 'Vui lòng chọn dịch vụ';
        break;
      case 'message':
        if (!value.trim()) errors.message = 'Vui lòng nhập nội dung';
        else if (value.trim().length < 10) errors.message = 'Nội dung phải có ít nhất 10 ký tự';
        break;
    }
    return errors;
  };

  useEffect(() => {
    const errors = {};
    Object.keys(formData).forEach(field => {
      if (touchedFields[field]) {
        Object.assign(errors, validateField(field, formData[field]));
      }
    });
    setFieldErrors(errors);
  }, [formData, touchedFields]);

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleBlur = e => {
    const { name } = e.target;
    setTouchedFields(prev => ({ ...prev, [name]: true }));
    setFocusedField(null);
  };

  const isFormValid = () => {
    const allErrors = {};
    Object.keys(formData).forEach(field => {
      Object.assign(allErrors, validateField(field, formData[field]));
    });
    return Object.keys(allErrors).length === 0;
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const allTouched = Object.keys(formData).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {});
    setTouchedFields(allTouched);

    if (!isFormValid()) {
      setStatus({
        loading: false,
        success: false,
        error: 'Vui lòng kiểm tra và sửa các lỗi trong form',
      });
      return;
    }

    setStatus({ loading: true, success: false, error: null });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus({ loading: false, success: true, error: null });
        setFormData({ name: '', email: '', phone: '', service: '', message: '' });
        setTouchedFields({});
        setFieldErrors({});
        setTimeout(() => setStatus(prev => ({ ...prev, success: false })), 5000);
      } else {
        throw new Error('Có lỗi xảy ra khi gửi form');
      }
    } catch (error) {
      setStatus({
        loading: false,
        success: false,
        error: error.message || 'Có lỗi xảy ra. Vui lòng thử lại sau.',
      });
      setTimeout(() => setStatus(prev => ({ ...prev, error: null })), 5000);
    }
  };

  const invalid = field => Boolean(fieldErrors[field] && touchedFields[field]);
  const textField = (field, id, type, label, placeholder, autoComplete) => (
    <div className="space-y-2">
      <label htmlFor={id} className="block pl-1 text-sm font-semibold text-foreground/85">
        {label} <span className="text-destructive">*</span>
      </label>
      <input
        type={type}
        id={id}
        name={field}
        autoComplete={autoComplete}
        value={formData[field]}
        onChange={handleChange}
        onBlur={handleBlur}
        onFocus={() => setFocusedField(field)}
        aria-invalid={invalid(field)}
        aria-describedby={invalid(field) ? `${id}-error` : undefined}
        className={cx(FIELD, fieldState(invalid(field), focusedField === field))}
        placeholder={placeholder}
      />
      {invalid(field) && <FieldError id={`${id}-error`}>{fieldErrors[field]}</FieldError>}
    </div>
  );

  const selectedService = SERVICES.find(s => s.label === formData.service);

  return (
    <section
      id="contact-section"
      className="section relative w-full overflow-hidden text-foreground"
    >
      <div className="grid-overlay pointer-events-none absolute inset-0 opacity-70" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        {/* Shown from the server, no JS fade-in: it is the first thing on /contact (LCP) */}
        <div className="mx-auto mb-16 max-w-3xl space-y-5 text-center lg:mb-20">
          <span className="eyebrow">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Tư vấn & Báo giá
          </span>
          <h2 className="heading-lg md:text-6xl">
            Sẵn Sàng <span className="text-gradient glow-text">Hỗ Trợ</span> Doanh Nghiệp
          </h2>
          <p className="lead">
            Đội ngũ chuyên gia của Bảo Long Scrap luôn sẵn sàng lắng nghe và cung cấp giải pháp thu
            gom, tiêu hủy tối ưu nhất cho bạn.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Left: contact channels */}
          <div className="space-y-6 lg:col-span-5">
            <Reveal className="space-y-3">
              <h3 className="flex items-center gap-3 font-jakarta text-2xl font-bold text-foreground">
                <IconTile icon={Headset} size="sm" solid />
                Kết nối với chúng tôi
              </h3>
              <p className="leading-relaxed text-muted-foreground">
                Cho dù bạn cần tiêu hủy tài liệu bảo mật, thu gom phế liệu hay có bất kỳ thắc mắc
                nào về quy trình, đừng ngần ngại liên hệ nhé.
              </p>
            </Reveal>

            <Reveal stagger className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {CONTACT_INFO.map(info => {
                const Wrapper = info.href ? 'a' : 'div';
                const ActionIcon = info.actionIcon || info.icon;
                return (
                  <RevealItem key={info.title}>
                    <Wrapper
                      {...(info.href
                        ? {
                            href: info.href,
                            ...(info.href.startsWith('http') && {
                              target: '_blank',
                              rel: 'noopener noreferrer',
                            }),
                          }
                        : {})}
                      className="glass card-hover group relative flex h-full items-center gap-5 overflow-hidden p-5"
                    >
                      <span className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-primary/0 blur-3xl transition-colors duration-700 group-hover:bg-primary/20" />
                      <IconTile icon={info.icon} />
                      <span className="min-w-0 flex-1">
                        <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
                          {info.title}
                        </span>
                        <span className="mt-1 block truncate font-semibold text-foreground">
                          {info.content}
                        </span>
                        <span className="block text-sm text-muted-foreground">
                          {info.subContent}
                        </span>
                      </span>
                      {info.action && (
                        <span className="hidden items-center gap-1.5 whitespace-nowrap rounded-full border border-primary/30 px-3 py-1.5 text-xs font-semibold text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:flex lg:flex">
                          <ActionIcon
                            className="h-3.5 w-3.5"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          {info.action}
                        </span>
                      )}
                    </Wrapper>
                  </RevealItem>
                );
              })}
            </Reveal>

            <Reveal className="relative overflow-hidden rounded-[var(--radius)] border border-primary/30 bg-primary/10 p-6">
              <div className="mb-3 flex items-center gap-4">
                <IconTile icon={LockKeyhole} size="sm" solid />
                <h4 className="font-jakarta text-lg font-bold text-foreground">
                  Cam kết từ Bảo Long
                </h4>
              </div>
              <p className="text-sm leading-relaxed text-foreground/80">
                Bảo mật tuyệt đối thông tin khách hàng. Thu mua phế liệu, tiêu hủy tài liệu, phá dỡ
                và hàng thanh lý tại An Giang.
              </p>
            </Reveal>
          </div>

          {/* Right: form */}
          <Reveal direction="left" delay={0.15} className="relative lg:col-span-7">
            <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-primary/20 via-transparent to-[hsl(var(--neon-2)/0.15)] blur-2xl" />
            <div className="glass relative overflow-hidden p-6 sm:p-10">
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/20 blur-[100px]" />

              <div className="relative mb-8 flex items-start gap-4">
                <IconTile icon={MessagesSquare} size="lg" className="hidden sm:inline-flex" />
                <div>
                  <h3 className="mb-2 font-jakarta text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    Gửi Yêu Cầu Tư Vấn
                  </h3>
                  <p className="text-muted-foreground">
                    Điền thông tin chi tiết để chúng tôi phục vụ bạn tốt nhất.
                  </p>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {status.success && (
                  <motion.div
                    role="status"
                    initial={{ opacity: 0, y: -10, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: 'auto' }}
                    exit={{ opacity: 0, y: -10, height: 0 }}
                    className="relative mb-8 flex items-start gap-4 overflow-hidden rounded-2xl border border-primary/40 bg-primary/10 p-5"
                  >
                    <CircleCheckBig
                      className="mt-0.5 h-6 w-6 flex-shrink-0 text-primary"
                      strokeWidth={1.75}
                    />
                    <div>
                      <h4 className="mb-1 font-bold text-foreground">Gửi thành công!</h4>
                      <p className="text-sm text-foreground/80">
                        Cảm ơn bạn. Bộ phận CSKH sẽ liên hệ với bạn trong thời gian sớm nhất.
                      </p>
                    </div>
                  </motion.div>
                )}

                {status.error && (
                  <motion.div
                    role="alert"
                    initial={{ opacity: 0, y: -10, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: 'auto' }}
                    exit={{ opacity: 0, y: -10, height: 0 }}
                    className="relative mb-8 flex items-start gap-4 overflow-hidden rounded-2xl border border-destructive/40 bg-destructive/10 p-5"
                  >
                    <TriangleAlert
                      className="mt-0.5 h-6 w-6 flex-shrink-0 text-destructive"
                      strokeWidth={1.75}
                    />
                    <div>
                      <h4 className="mb-1 font-bold text-foreground">Đã có lỗi xảy ra</h4>
                      <p className="text-sm text-destructive">{status.error}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="relative space-y-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  {textField('name', nameId, 'text', 'Họ và tên', 'Nguyễn Văn A', 'name')}
                  {textField('phone', phoneId, 'tel', 'Số điện thoại', '0909 123 456', 'tel')}
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  {textField(
                    'email',
                    emailId,
                    'email',
                    'Địa chỉ Email',
                    'example@email.com',
                    'email'
                  )}

                  {/* Service picker */}
                  <div className="space-y-2">
                    <label
                      id={`${serviceId}-label`}
                      className="block pl-1 text-sm font-semibold text-foreground/85"
                    >
                      Dịch vụ quan tâm <span className="text-destructive">*</span>
                    </label>
                    <div className="relative" ref={dropdownRef}>
                      <button
                        type="button"
                        id={serviceId}
                        aria-haspopup="listbox"
                        aria-expanded={isServiceDropdownOpen}
                        aria-labelledby={`${serviceId}-label ${serviceId}`}
                        aria-invalid={invalid('service')}
                        onClick={() => {
                          setIsServiceDropdownOpen(open => !open);
                          setFocusedField('service');
                          if (!touchedFields.service) {
                            setTouchedFields(prev => ({ ...prev, service: true }));
                          }
                        }}
                        className={cx(
                          FIELD,
                          'flex items-center justify-between gap-3 text-left',
                          fieldState(invalid('service'), isServiceDropdownOpen),
                          !formData.service && 'text-muted-foreground'
                        )}
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          {selectedService && (
                            <selectedService.icon
                              className="h-4 w-4 flex-shrink-0 text-primary"
                              strokeWidth={1.75}
                            />
                          )}
                          <span className="truncate">
                            {formData.service || '-- Chọn dịch vụ --'}
                          </span>
                        </span>
                        <ChevronsUpDown
                          className="h-4 w-4 flex-shrink-0 text-muted-foreground"
                          strokeWidth={1.75}
                        />
                      </button>

                      <AnimatePresence>
                        {isServiceDropdownOpen && (
                          <motion.ul
                            role="listbox"
                            aria-labelledby={`${serviceId}-label`}
                            initial={{ opacity: 0, y: 8, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 8, scale: 0.97 }}
                            transition={{ duration: 0.18, ease: 'easeOut' }}
                            className="absolute z-50 mt-2 w-full overflow-hidden rounded-2xl border border-white/10 bg-[hsl(var(--background)/0.95)] p-1.5 shadow-2xl backdrop-blur-xl"
                          >
                            {SERVICES.map(service => {
                              const selected = formData.service === service.label;
                              return (
                                <li key={service.label} role="option" aria-selected={selected}>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      handleChange({
                                        target: { name: 'service', value: service.label },
                                      });
                                      setIsServiceDropdownOpen(false);
                                    }}
                                    className={cx(
                                      'flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left font-medium transition-colors',
                                      selected
                                        ? 'bg-primary/15 text-primary'
                                        : 'text-foreground/85 hover:bg-white/5 hover:text-foreground'
                                    )}
                                  >
                                    <IconTile icon={service.icon} size="sm" solid={selected} />
                                    <span className="flex-1">{service.label}</span>
                                    {selected && <Check className="h-4 w-4" strokeWidth={2} />}
                                  </button>
                                </li>
                              );
                            })}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </div>
                    {invalid('service') && (
                      <FieldError id={`${serviceId}-error`}>{fieldErrors.service}</FieldError>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label
                    htmlFor={messageId}
                    className="block pl-1 text-sm font-semibold text-foreground/85"
                  >
                    Chi tiết yêu cầu <span className="text-destructive">*</span>
                  </label>
                  <textarea
                    id={messageId}
                    name="message"
                    rows="4"
                    maxLength={500}
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    onFocus={() => setFocusedField('message')}
                    aria-invalid={invalid('message')}
                    aria-describedby={invalid('message') ? `${messageId}-error` : undefined}
                    className={cx(
                      FIELD,
                      'resize-none',
                      fieldState(invalid('message'), focusedField === 'message')
                    )}
                    placeholder="Hãy mô tả rõ hơn về nhu cầu của bạn (số lượng, địa điểm, loại tài liệu...)"
                  />
                  <div className="flex items-center justify-between px-1">
                    {invalid('message') ? (
                      <FieldError id={`${messageId}-error`}>{fieldErrors.message}</FieldError>
                    ) : (
                      <span />
                    )}
                    <span className="font-mono text-xs text-muted-foreground">
                      {formData.message.length}/500
                    </span>
                  </div>
                </div>

                <div className="pt-3">
                  <button
                    type="submit"
                    disabled={status.loading}
                    className="btn btn-cta btn-lg w-full disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status.loading ? (
                      <>
                        <LoaderCircle
                          className="h-5 w-5 animate-spin"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        Đang xử lý...
                      </>
                    ) : (
                      <>
                        Gửi Yêu Cầu Tư Vấn
                        <SendHorizontal className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                      </>
                    )}
                  </button>
                  <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-sm text-muted-foreground">
                    <LockKeyhole className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                    Bằng việc gửi form, bạn đồng ý với chính sách bảo mật của chúng tôi.
                  </p>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
