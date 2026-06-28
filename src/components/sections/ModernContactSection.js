'use client';
import { useState, useEffect, useId, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  ShieldCheck,
  Send,
  CheckCircle2,
  AlertCircle,
  Building2,
  Lock,
  Leaf,
  ChevronDown,
} from 'lucide-react';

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
  const [isMounted, setIsMounted] = useState(false);
  const [isServiceDropdownOpen, setIsServiceDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Xử lý click ra ngoài để đóng Dropdown
  useEffect(() => {
    const handleClickOutside = event => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsServiceDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const uniqueId = useId();
  const nameId = `${uniqueId}-name`;
  const emailId = `${uniqueId}-email`;
  const phoneId = `${uniqueId}-phone`;
  const serviceId = `${uniqueId}-service`;
  const messageId = `${uniqueId}-message`;

  const services = ['Tiêu hủy giấy', 'Xử lý chất thải nguy hại'];

  const contactInfo = [
    {
      icon: <Building2 className="w-6 h-6" />,
      title: 'Địa chỉ văn phòng',
      content: 'A17-36A đường số 02, KDC Nam An Hòa',
      subContent: 'Phường An Hòa, TP. Rạch Giá, Tỉnh Kiên Giang',
      color: 'blue',
      gradient: 'from-blue-500/10 to-indigo-500/10',
      iconColor: 'text-blue-600',
      delay: 0.1,
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email liên hệ',
      content: 'info@baolongscrap.vn',
      subContent: 'Phản hồi trong vòng 24h',
      color: 'cyan',
      gradient: 'from-cyan-500/10 to-blue-500/10',
      iconColor: 'text-cyan-600',
      delay: 0.2,
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Hotline 24/7',
      content: '(+84) 876 789 252',
      subContent: 'Hỗ trợ khách hàng liên tục',
      color: 'emerald',
      gradient: 'from-emerald-500/10 to-teal-500/10',
      iconColor: 'text-eco-600',
      delay: 0.3,
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Giờ làm việc',
      content: 'Thứ 2 - Thứ 6',
      subContent: '8:00 Sáng - 5:00 Chiều',
      color: 'orange',
      gradient: 'from-orange-500/10 to-amber-500/10',
      iconColor: 'text-orange-500',
      delay: 0.4,
    },
  ];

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

  const handleFocus = name => {
    setFocusedField(name);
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

  return (
    <section
      id="contact-section"
      className="relative bg-slate-50 text-slate-800 overflow-hidden pt-20 pb-24 font-sans border-t border-slate-200"
    >
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-green-100 rounded-full blur-[100px] opacity-60 translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-100 rounded-full blur-[100px] opacity-60 -translate-x-1/3 translate-y-1/3" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 border border-green-200 text-eco-700 font-bold text-sm mb-6 uppercase tracking-wide"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-eco-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-eco-600"></span>
            </span>
            Tư vấn & Báo giá
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-6"
          >
            Sẵn Sàng Hỗ Trợ Doanh Nghiệp
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto font-medium leading-relaxed"
          >
            Đội ngũ chuyên gia của Bảo Long Scrap luôn sẵn sàng lắng nghe và cung cấp giải pháp thu
            gom, tiêu hủy tối ưu nhất cho bạn.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                <Leaf className="w-6 h-6 text-eco-600" />
                Kết nối với chúng tôi
              </h3>
              <p className="text-slate-600 leading-relaxed font-medium">
                Cho dù bạn cần tiêu hủy tài liệu bảo mật, thu gom phế liệu hay có bất kỳ thắc mắc
                nào về quy trình, đừng ngần ngại liên hệ nhé.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {contactInfo.map((info, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: info.delay }}
                  whileHover={{ scale: 1.02 }}
                  className="group relative p-6 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 hover:border-eco-200 transition-all duration-300 overflow-hidden shadow-sm hover:shadow-md"
                >
                  <div
                    className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${info.gradient} rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                  />

                  <div className="relative z-10 flex items-start gap-5">
                    <div
                      className={`flex-shrink-0 w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center ${info.iconColor} group-hover:scale-110 group-hover:bg-white transition-all duration-300 shadow-sm`}
                    >
                      {info.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-slate-900 mb-1">{info.title}</h4>
                      <p className="text-slate-700 font-semibold mb-1">{info.content}</p>
                      <p className="text-sm text-slate-500 font-medium">{info.subContent}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Trust Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-8 p-6 rounded-2xl bg-green-50 border border-green-200 relative overflow-hidden"
            >
              <div className="flex items-center gap-4 mb-3">
                <ShieldCheck className="w-8 h-8 text-eco-600" />
                <h4 className="text-lg font-bold text-eco-800">Cam kết từ Bảo Long</h4>
              </div>
              <p className="text-eco-700 text-sm leading-relaxed font-medium">
                Bảo mật tuyệt đối thông tin khách hàng. Hệ thống của chúng tôi đạt chuẩn ISO 14001
                về quy trình bảo vệ môi trường.
              </p>
            </motion.div>
          </div>

          {/* Right Column: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7 relative"
          >
            <div className="relative p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-xl">
              <div className="relative z-10">
                <div className="mb-8">
                  <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
                    Gửi Yêu Cầu Tư Vấn
                  </h3>
                  <p className="text-slate-600 font-medium">
                    Điền thông tin chi tiết để chúng tôi phục vụ bạn tốt nhất.
                  </p>
                </div>

                <AnimatePresence mode="wait">
                  {status.success && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, height: 0 }}
                      animate={{ opacity: 1, y: 0, height: 'auto' }}
                      exit={{ opacity: 0, y: -10, height: 0 }}
                      className="mb-8 p-5 bg-green-50 border border-green-200 rounded-2xl flex items-start gap-4 overflow-hidden"
                    >
                      <CheckCircle2 className="w-6 h-6 text-eco-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-eco-800 font-bold mb-1">Gửi thành công!</h4>
                        <p className="text-eco-700 text-sm font-medium">
                          Cảm ơn bạn. Bộ phận CSKH sẽ liên hệ với bạn trong thời gian sớm nhất.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {status.error && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, height: 0 }}
                      animate={{ opacity: 1, y: 0, height: 'auto' }}
                      exit={{ opacity: 0, y: -10, height: 0 }}
                      className="mb-8 p-5 bg-red-50 border border-red-200 rounded-2xl flex items-start gap-4 overflow-hidden"
                    >
                      <AlertCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-red-700 font-bold mb-1">Đã có lỗi xảy ra</h4>
                        <p className="text-red-600 text-sm font-medium">{status.error}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="grid sm:grid-cols-2 gap-6">
                    {/* Name Field */}
                    <div className="space-y-2">
                      <label
                        htmlFor={nameId}
                        className="block text-sm font-bold text-slate-700 ml-1"
                      >
                        Họ và tên <span className="text-red-500">*</span>
                      </label>
                      <div className="relative group">
                        <input
                          type="text"
                          id={nameId}
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          onFocus={() => handleFocus('name')}
                          className={`w-full px-5 py-4 bg-slate-50 border rounded-xl text-slate-900 placeholder-slate-400 outline-none transition-all duration-300 font-medium
                            ${
                              fieldErrors.name && touchedFields.name
                                ? 'border-red-300 focus:border-red-500 focus:ring-4 focus:ring-red-500/10'
                                : focusedField === 'name'
                                  ? 'border-eco-500 focus:ring-4 focus:ring-eco-500/10'
                                  : 'border-slate-200 hover:border-slate-300'
                            }`}
                          placeholder="Nguyễn Văn A"
                        />
                      </div>
                      {fieldErrors.name && touchedFields.name && (
                        <p className="text-red-500 text-sm pl-1 font-medium">{fieldErrors.name}</p>
                      )}
                    </div>

                    {/* Phone Field */}
                    <div className="space-y-2">
                      <label
                        htmlFor={phoneId}
                        className="block text-sm font-bold text-slate-700 ml-1"
                      >
                        Số điện thoại <span className="text-red-500">*</span>
                      </label>
                      <div className="relative group">
                        <input
                          type="tel"
                          id={phoneId}
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          onFocus={() => handleFocus('phone')}
                          className={`w-full px-5 py-4 bg-slate-50 border rounded-xl text-slate-900 placeholder-slate-400 outline-none transition-all duration-300 font-medium
                            ${
                              fieldErrors.phone && touchedFields.phone
                                ? 'border-red-300 focus:border-red-500 focus:ring-4 focus:ring-red-500/10'
                                : focusedField === 'phone'
                                  ? 'border-eco-500 focus:ring-4 focus:ring-eco-500/10'
                                  : 'border-slate-200 hover:border-slate-300'
                            }`}
                          placeholder="0909 123 456"
                        />
                      </div>
                      {fieldErrors.phone && touchedFields.phone && (
                        <p className="text-red-500 text-sm pl-1 font-medium">{fieldErrors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    {/* Email Field */}
                    <div className="space-y-2">
                      <label
                        htmlFor={emailId}
                        className="block text-sm font-bold text-slate-700 ml-1"
                      >
                        Địa chỉ Email <span className="text-red-500">*</span>
                      </label>
                      <div className="relative group">
                        <input
                          type="email"
                          id={emailId}
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          onFocus={() => handleFocus('email')}
                          className={`w-full px-5 py-4 bg-slate-50 border rounded-xl text-slate-900 placeholder-slate-400 outline-none transition-all duration-300 font-medium
                            ${
                              fieldErrors.email && touchedFields.email
                                ? 'border-red-300 focus:border-red-500 focus:ring-4 focus:ring-red-500/10'
                                : focusedField === 'email'
                                  ? 'border-eco-500 focus:ring-4 focus:ring-eco-500/10'
                                  : 'border-slate-200 hover:border-slate-300'
                            }`}
                          placeholder="example@email.com"
                        />
                      </div>
                      {fieldErrors.email && touchedFields.email && (
                        <p className="text-red-500 text-sm pl-1 font-medium">{fieldErrors.email}</p>
                      )}
                    </div>

                    {/* Service Field */}
                    <div className="space-y-2">
                      <label
                        htmlFor={serviceId}
                        className="block text-sm font-bold text-slate-700 ml-1"
                      >
                        Dịch vụ quan tâm <span className="text-red-500">*</span>
                      </label>
                      <div className="relative group" ref={dropdownRef}>
                        {/* Custom Dropdown Trigger */}
                        <button
                          type="button"
                          onClick={() => {
                            setIsServiceDropdownOpen(!isServiceDropdownOpen);
                            handleFocus('service');
                            if (!touchedFields.service) {
                              setTouchedFields(prev => ({ ...prev, service: true }));
                            }
                          }}
                          className={`w-full px-5 py-4 bg-slate-50 border rounded-xl outline-none transition-all duration-300 cursor-pointer font-medium flex justify-between items-center
                            ${
                              fieldErrors.service && touchedFields.service
                                ? 'border-red-300 focus:border-red-500 focus:ring-4 focus:ring-red-500/10'
                                : isServiceDropdownOpen
                                  ? 'border-eco-500 ring-4 ring-eco-500/10 bg-white'
                                  : 'border-slate-200 hover:border-slate-300 hover:bg-slate-100/50'
                            } ${!formData.service ? 'text-slate-400' : 'text-slate-900'}`}
                        >
                          <span className="truncate">
                            {formData.service || '-- Chọn dịch vụ --'}
                          </span>
                          <ChevronDown
                            className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${isServiceDropdownOpen ? 'rotate-180 text-eco-500' : ''}`}
                          />
                        </button>

                        {/* Custom Dropdown Menu */}
                        <AnimatePresence>
                          {isServiceDropdownOpen && (
                            <motion.div
                              initial={{ opacity: 0, y: 10, scale: 0.95 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: 10, scale: 0.95 }}
                              transition={{ duration: 0.2, ease: 'easeOut' }}
                              className="absolute z-50 w-full mt-2 bg-white border border-slate-100 rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] overflow-hidden"
                            >
                              <div className="py-2">
                                {services.map((service, idx) => (
                                  <button
                                    key={idx}
                                    type="button"
                                    onClick={() => {
                                      // Trigger onChange behavior
                                      handleChange({ target: { name: 'service', value: service } });
                                      setIsServiceDropdownOpen(false);
                                    }}
                                    className={`w-full px-5 py-3 text-left transition-colors duration-200 font-medium flex items-center justify-between group
                                      ${
                                        formData.service === service
                                          ? 'bg-eco-50 text-eco-700'
                                          : 'text-slate-700 hover:bg-slate-50 hover:text-eco-600'
                                      }`}
                                  >
                                    <span>{service}</span>
                                    {formData.service === service && (
                                      <CheckCircle2 className="w-5 h-5 text-eco-600 drop-shadow-sm" />
                                    )}
                                  </button>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                      {fieldErrors.service && touchedFields.service && (
                        <p className="text-red-500 text-sm pl-1 font-medium">
                          {fieldErrors.service}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Message Field */}
                  <div className="space-y-2">
                    <label
                      htmlFor={messageId}
                      className="block text-sm font-bold text-slate-700 ml-1"
                    >
                      Chi tiết yêu cầu <span className="text-red-500">*</span>
                    </label>
                    <div className="relative group">
                      <textarea
                        id={messageId}
                        name="message"
                        rows="4"
                        value={formData.message}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        onFocus={() => handleFocus('message')}
                        className={`w-full px-5 py-4 bg-slate-50 border rounded-xl text-slate-900 placeholder-slate-400 outline-none transition-all duration-300 resize-none font-medium
                          ${
                            fieldErrors.message && touchedFields.message
                              ? 'border-red-300 focus:border-red-500 focus:ring-4 focus:ring-red-500/10'
                              : focusedField === 'message'
                                ? 'border-eco-500 focus:ring-4 focus:ring-eco-500/10'
                                : 'border-slate-200 hover:border-slate-300'
                          }`}
                        placeholder="Hãy mô tả rõ hơn về nhu cầu của bạn (số lượng, địa điểm, loại tài liệu...)"
                      />
                    </div>
                    <div className="flex justify-between items-center px-1">
                      {fieldErrors.message && touchedFields.message ? (
                        <p className="text-red-500 text-sm font-medium">{fieldErrors.message}</p>
                      ) : (
                        <span />
                      )}
                      <span className="text-xs text-slate-400 font-semibold">
                        {formData.message.length}/500
                      </span>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={status.loading}
                      className={`relative w-full overflow-hidden rounded-xl font-bold text-lg py-4 transition-all duration-300 shadow-lg
                        ${
                          status.loading
                            ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                            : 'bg-eco-orange text-white hover:bg-eco-orangeHover hover:shadow-orange-500/30 cursor-pointer transform hover:-translate-y-1'
                        }`}
                    >
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        {status.loading ? (
                          <>
                            <svg
                              className="animate-spin -ml-1 mr-3 h-5 w-5 text-slate-500"
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 24 24"
                            >
                              <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                              ></circle>
                              <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                              ></path>
                            </svg>
                            Đang xử lý...
                          </>
                        ) : (
                          <>
                            Gửi Yêu Cầu Tư Vấn <Send className="w-5 h-5 ml-1" />
                          </>
                        )}
                      </span>
                    </button>
                    <p className="text-center text-slate-500 text-sm mt-4 font-medium">
                      Bằng việc gửi form, bạn đồng ý với chính sách bảo mật của chúng tôi.
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
