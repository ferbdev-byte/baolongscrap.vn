'use client';
import { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useId } from '@/src/utils/accessibility';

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

  // Only render particles on client side
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Generate unique IDs for form fields
  const nameId = useId('name');
  const emailId = useId('email');
  const phoneId = useId('phone');
  const serviceId = useId('service');
  const messageId = useId('message');

  const services = [
    'Tiêu hủy tài liệu định kỳ',
    'Thu mua phế phẩm nông nghiệp',
    'Xử lý chất thải nguy hại',
    'Thu hồi pin cũ',
    'Tiêu hủy thuốc hết hạn',
    'Dịch vụ khác',
  ];

  // Contact info data
  const contactInfo = [
    {
      icon: '📍',
      title: 'Địa chỉ văn phòng',
      content: 'A17-36A đường số 02, khu Nam An Hòa',
      subContent: 'phường Rạch Giá, tỉnh An Giang',
      color: 'cyan',
    },
    {
      icon: '✉️',
      title: 'Email liên hệ',
      content: 'info@baolongscrap.vn',
      subContent: 'Phản hồi trong 24h',
      color: 'blue',
    },
    {
      icon: '📞',
      title: 'Hotline 24/7',
      content: '(+84) 876 789 252',
      subContent: 'Hỗ trợ khách hàng',
      color: 'emerald',
    },
    {
      icon: '⏰',
      title: 'Giờ làm việc',
      content: 'Thứ 2 - Thứ 6',
      subContent: '8:00 - 17:00',
      color: 'purple',
    },
  ];

  // Validation functions
  const validateField = (name, value) => {
    const errors = {};

    switch (name) {
      case 'name':
        if (!value.trim()) {
          errors.name = 'Vui lòng nhập họ tên';
        } else if (value.trim().length < 2) {
          errors.name = 'Họ tên phải có ít nhất 2 ký tự';
        }
        break;

      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!value.trim()) {
          errors.email = 'Vui lòng nhập email';
        } else if (!emailRegex.test(value)) {
          errors.email = 'Email không hợp lệ';
        }
        break;

      case 'phone':
        const phoneRegex = /^[0-9]{10,11}$/;
        if (!value.trim()) {
          errors.phone = 'Vui lòng nhập số điện thoại';
        } else if (!phoneRegex.test(value.replace(/\s/g, ''))) {
          errors.phone = 'Số điện thoại không hợp lệ (10-11 chữ số)';
        }
        break;

      case 'service':
        if (!value) {
          errors.service = 'Vui lòng chọn dịch vụ';
        }
        break;

      case 'message':
        if (!value.trim()) {
          errors.message = 'Vui lòng nhập nội dung';
        } else if (value.trim().length < 10) {
          errors.message = 'Nội dung phải có ít nhất 10 ký tự';
        }
        break;
    }

    return errors;
  };

  // Real-time validation
  useEffect(() => {
    const errors = {};
    Object.keys(formData).forEach(field => {
      if (touchedFields[field]) {
        const fieldError = validateField(field, formData[field]);
        Object.assign(errors, fieldError);
      }
    });
    setFieldErrors(errors);
  }, [formData, touchedFields]);

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleBlur = e => {
    const { name } = e.target;
    setTouchedFields({
      ...touchedFields,
      [name]: true,
    });
    setFocusedField(null);
  };

  const handleFocus = fieldName => {
    setFocusedField(fieldName);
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

    // Mark all fields as touched for validation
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
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus({ loading: false, success: true, error: null });
        setFormData({
          name: '',
          email: '',
          phone: '',
          service: '',
          message: '',
        });
        setTouchedFields({});
        setFieldErrors({});

        // Auto-hide success message after 5 seconds
        setTimeout(() => {
          setStatus(prev => ({ ...prev, success: false }));
        }, 5000);
      } else {
        throw new Error('Có lỗi xảy ra khi gửi form');
      }
    } catch (error) {
      setStatus({
        loading: false,
        success: false,
        error: error.message || 'Có lỗi xảy ra. Vui lòng thử lại sau.',
      });

      setTimeout(() => {
        setStatus(prev => ({ ...prev, error: null }));
      }, 5000);
    }
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 overflow-hidden">
      {/* Background Pattern - Grid */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(6, 182, 212, 0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(6, 182, 212, 0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      {/* Ambient Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-3xl" />

      {/* Floating Particles - Only render on client */}
      {isMounted &&
        [...Array(20)].map((_, i) => {
          const startX = Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1920);
          const startY =
            Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1080);
          const endX = Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1920);
          const endY = Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1080);

          return (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-cyan-400/30 rounded-full"
              initial={{
                x: startX,
                y: startY,
              }}
              animate={{
                y: [null, endY],
                x: [null, endX],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 10 + Math.random() * 20,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          );
        })}

      <div className="relative container mx-auto px-4 py-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-2 bg-cyan-500/10 border border-cyan-400/30 rounded-full mb-6"
          >
            <span className="text-cyan-400 font-medium text-sm">Liên Hệ Với Chúng Tôi</span>
          </motion.div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Sẵn Sàng Hỗ Trợ Bạn
          </h1>

          <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto">
            Đội ngũ chuyên gia của Bảo Long Scrap luôn sẵn sàng tư vấn và đồng hành cùng bạn. Hãy để
            lại thông tin, chúng tôi sẽ liên hệ trong vòng 24 giờ.
          </p>
        </motion.div>

        {/* Main Content - 2 Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Left Column - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Intro Text */}
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-white">Chúng Tôi Lắng Nghe, Bạn Chia Sẻ</h2>
              <p className="text-slate-300 text-lg leading-relaxed">
                Với hơn <span className="text-cyan-400 font-semibold">15 năm kinh nghiệm</span>, Bảo
                Long Scrap tự hào là đối tác tin cậy của hơn{' '}
                <span className="text-emerald-400 font-semibold">1000+ doanh nghiệp</span> trong
                việc xử lý và tiêu hủy tài liệu một cách an toàn, bảo mật.
              </p>
              <p className="text-slate-400">
                Mọi thông tin của bạn được bảo mật tuyệt đối. Chúng tôi cam kết phản hồi nhanh chóng
                và tư vấn chi tiết nhất để đáp ứng nhu cầu của bạn.
              </p>
            </div>

            {/* Contact Info Cards */}
            <div className="space-y-4">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{
                    scale: 1.02,
                    x: 5,
                    boxShadow: '0 20px 40px rgba(6, 182, 212, 0.15)',
                  }}
                  className="group relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 cursor-pointer overflow-hidden"
                >
                  {/* Hover Glow */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-r from-${item.color}-500/0 via-${item.color}-500/10 to-${item.color}-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                  />

                  <div className="relative flex items-start space-x-4">
                    {/* Icon */}
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      transition={{ type: 'spring', stiffness: 400 }}
                      className={`flex-shrink-0 w-14 h-14 bg-gradient-to-br from-${item.color}-500/20 to-${item.color}-600/20 rounded-xl flex items-center justify-center border border-${item.color}-400/30`}
                    >
                      <span className="text-3xl">{item.icon}</span>
                    </motion.div>

                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="text-white font-semibold text-lg mb-1 group-hover:text-cyan-400 transition-colors">
                        {item.title}
                      </h3>
                      <p className={`text-${item.color}-400 font-medium mb-1`}>{item.content}</p>
                      <p className="text-slate-400 text-sm">{item.subContent}</p>
                    </div>

                    {/* Arrow Icon */}
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="text-slate-500 group-hover:text-cyan-400 transition-colors"
                    >
                      →
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Trust Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-emerald-500/10 border border-cyan-400/20 rounded-2xl p-6"
            >
              <div className="flex items-center space-x-3 mb-3">
                <div className="flex-shrink-0 w-10 h-10 bg-cyan-500/20 rounded-full flex items-center justify-center">
                  <span className="text-2xl">🛡️</span>
                </div>
                <h4 className="text-white font-semibold text-lg">Cam Kết Bảo Mật Thông Tin</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Mọi thông tin khách hàng được mã hóa và bảo vệ theo tiêu chuẩn quốc tế. Chúng tôi
                không chia sẻ dữ liệu của bạn với bên thứ ba.
              </p>
            </motion.div>
          </motion.div>

          {/* Right Column - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="sticky top-24">
              <div className="relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-8 shadow-2xl">
                {/* Corner Glows */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/20 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl" />

                <div className="relative z-10">
                  {/* Form Header */}
                  <div className="mb-8">
                    <h3 className="text-2xl font-bold text-white mb-2">Gửi Yêu Cầu Tư Vấn</h3>
                    <p className="text-slate-400">
                      Điền thông tin bên dưới, chúng tôi sẽ liên hệ ngay
                    </p>
                  </div>

                  {/* Success Message */}
                  {status.success && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9, y: -10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      className="mb-6 p-4 bg-gradient-to-r from-emerald-500/20 to-green-500/20 border border-emerald-400/50 rounded-xl"
                    >
                      <div className="flex items-start space-x-3">
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring', delay: 0.2 }}
                          className="flex-shrink-0 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center"
                        >
                          <svg
                            className="w-4 h-4 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={3}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </motion.div>
                        <div>
                          <p className="text-emerald-300 font-semibold mb-1">Gửi thành công!</p>
                          <p className="text-emerald-200/80 text-sm">
                            Cảm ơn bạn đã liên hệ. Chúng tôi sẽ phản hồi trong vòng 24 giờ.
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Error Message */}
                  {status.error && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9, y: -10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      className="mb-6 p-4 bg-gradient-to-r from-red-500/20 to-pink-500/20 border border-red-400/50 rounded-xl"
                    >
                      <div className="flex items-start space-x-3">
                        <div className="flex-shrink-0 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-sm">!</span>
                        </div>
                        <p className="text-red-300 text-sm">{status.error}</p>
                      </div>
                    </motion.div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                    {/* Name Field */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.1 }}
                    >
                      <label
                        htmlFor={nameId}
                        className="block text-sm font-medium text-slate-300 mb-2"
                      >
                        Họ và tên <span className="text-red-400">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          id={nameId}
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          onFocus={() => handleFocus('name')}
                          className={`w-full px-4 py-3 bg-slate-900/50 border rounded-xl text-white placeholder-slate-500 
                            focus:outline-none transition-all duration-300
                            ${
                              fieldErrors.name && touchedFields.name
                                ? 'border-red-400/50 focus:border-red-400 focus:ring-2 focus:ring-red-400/20'
                                : focusedField === 'name'
                                  ? 'border-cyan-400/50 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 shadow-lg shadow-cyan-500/10'
                                  : 'border-slate-700 hover:border-slate-600'
                            }`}
                          placeholder="Nguyễn Văn A"
                        />
                        {/* Glow effect on focus */}
                        {focusedField === 'name' && (
                          <motion.div
                            layoutId="input-glow"
                            className="absolute inset-0 rounded-xl border-2 border-cyan-400/30 pointer-events-none"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                          />
                        )}
                      </div>
                      {fieldErrors.name && touchedFields.name && (
                        <motion.p
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-2 text-sm text-red-400"
                        >
                          {fieldErrors.name}
                        </motion.p>
                      )}
                    </motion.div>

                    {/* Email Field */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.15 }}
                    >
                      <label
                        htmlFor={emailId}
                        className="block text-sm font-medium text-slate-300 mb-2"
                      >
                        Email <span className="text-red-400">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type="email"
                          id={emailId}
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          onFocus={() => handleFocus('email')}
                          className={`w-full px-4 py-3 bg-slate-900/50 border rounded-xl text-white placeholder-slate-500 
                            focus:outline-none transition-all duration-300
                            ${
                              fieldErrors.email && touchedFields.email
                                ? 'border-red-400/50 focus:border-red-400 focus:ring-2 focus:ring-red-400/20'
                                : focusedField === 'email'
                                  ? 'border-cyan-400/50 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 shadow-lg shadow-cyan-500/10'
                                  : 'border-slate-700 hover:border-slate-600'
                            }`}
                          placeholder="example@email.com"
                        />
                        {focusedField === 'email' && (
                          <motion.div
                            layoutId="input-glow"
                            className="absolute inset-0 rounded-xl border-2 border-cyan-400/30 pointer-events-none"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                          />
                        )}
                      </div>
                      {fieldErrors.email && touchedFields.email && (
                        <motion.p
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-2 text-sm text-red-400"
                        >
                          {fieldErrors.email}
                        </motion.p>
                      )}
                    </motion.div>

                    {/* Phone Field */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.2 }}
                    >
                      <label
                        htmlFor={phoneId}
                        className="block text-sm font-medium text-slate-300 mb-2"
                      >
                        Số điện thoại <span className="text-red-400">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type="tel"
                          id={phoneId}
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          onFocus={() => handleFocus('phone')}
                          className={`w-full px-4 py-3 bg-slate-900/50 border rounded-xl text-white placeholder-slate-500 
                            focus:outline-none transition-all duration-300
                            ${
                              fieldErrors.phone && touchedFields.phone
                                ? 'border-red-400/50 focus:border-red-400 focus:ring-2 focus:ring-red-400/20'
                                : focusedField === 'phone'
                                  ? 'border-cyan-400/50 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 shadow-lg shadow-cyan-500/10'
                                  : 'border-slate-700 hover:border-slate-600'
                            }`}
                          placeholder="0909123456"
                        />
                        {focusedField === 'phone' && (
                          <motion.div
                            layoutId="input-glow"
                            className="absolute inset-0 rounded-xl border-2 border-cyan-400/30 pointer-events-none"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                          />
                        )}
                      </div>
                      {fieldErrors.phone && touchedFields.phone && (
                        <motion.p
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-2 text-sm text-red-400"
                        >
                          {fieldErrors.phone}
                        </motion.p>
                      )}
                    </motion.div>

                    {/* Service Field */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.25 }}
                    >
                      <label
                        htmlFor={serviceId}
                        className="block text-sm font-medium text-slate-300 mb-2"
                      >
                        Dịch vụ quan tâm <span className="text-red-400">*</span>
                      </label>
                      <div className="relative">
                        <select
                          id={serviceId}
                          name="service"
                          required
                          value={formData.service}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          onFocus={() => handleFocus('service')}
                          className={`w-full px-4 py-3 bg-slate-900/50 border rounded-xl text-white 
                            focus:outline-none transition-all duration-300 appearance-none cursor-pointer
                            ${
                              fieldErrors.service && touchedFields.service
                                ? 'border-red-400/50 focus:border-red-400 focus:ring-2 focus:ring-red-400/20'
                                : focusedField === 'service'
                                  ? 'border-cyan-400/50 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 shadow-lg shadow-cyan-500/10'
                                  : 'border-slate-700 hover:border-slate-600'
                            }`}
                        >
                          <option value="" className="bg-slate-900">
                            -- Chọn dịch vụ --
                          </option>
                          {services.map((service, index) => (
                            <option key={index} value={service} className="bg-slate-900">
                              {service}
                            </option>
                          ))}
                        </select>
                        {/* Dropdown arrow */}
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </div>
                        {focusedField === 'service' && (
                          <motion.div
                            layoutId="input-glow"
                            className="absolute inset-0 rounded-xl border-2 border-cyan-400/30 pointer-events-none"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                          />
                        )}
                      </div>
                      {fieldErrors.service && touchedFields.service && (
                        <motion.p
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-2 text-sm text-red-400"
                        >
                          {fieldErrors.service}
                        </motion.p>
                      )}
                    </motion.div>

                    {/* Message Field */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.3 }}
                    >
                      <label
                        htmlFor={messageId}
                        className="block text-sm font-medium text-slate-300 mb-2"
                      >
                        Nội dung <span className="text-red-400">*</span>
                      </label>
                      <div className="relative">
                        <textarea
                          id={messageId}
                          name="message"
                          required
                          rows="4"
                          value={formData.message}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          onFocus={() => handleFocus('message')}
                          className={`w-full px-4 py-3 bg-slate-900/50 border rounded-xl text-white placeholder-slate-500 
                            focus:outline-none transition-all duration-300 resize-none
                            ${
                              fieldErrors.message && touchedFields.message
                                ? 'border-red-400/50 focus:border-red-400 focus:ring-2 focus:ring-red-400/20'
                                : focusedField === 'message'
                                  ? 'border-cyan-400/50 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 shadow-lg shadow-cyan-500/10'
                                  : 'border-slate-700 hover:border-slate-600'
                            }`}
                          placeholder="Mô tả chi tiết yêu cầu của bạn..."
                        />
                        {focusedField === 'message' && (
                          <motion.div
                            layoutId="input-glow"
                            className="absolute inset-0 rounded-xl border-2 border-cyan-400/30 pointer-events-none"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                          />
                        )}
                      </div>
                      <div className="flex justify-between items-center mt-2">
                        {fieldErrors.message && touchedFields.message ? (
                          <motion.p
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-sm text-red-400"
                          >
                            {fieldErrors.message}
                          </motion.p>
                        ) : (
                          <div />
                        )}
                        <span className="text-xs text-slate-500">
                          {formData.message.length}/500
                        </span>
                      </div>
                    </motion.div>

                    {/* Submit Button */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.35 }}
                    >
                      <motion.button
                        type="submit"
                        disabled={status.loading || !isFormValid()}
                        whileHover={!status.loading && isFormValid() ? { scale: 1.02 } : {}}
                        whileTap={!status.loading && isFormValid() ? { scale: 0.98 } : {}}
                        className={`group relative w-full py-4 rounded-xl font-semibold text-lg overflow-hidden transition-all duration-300
                          ${
                            status.loading || !isFormValid()
                              ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
                              : 'bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-500 text-white shadow-lg shadow-cyan-500/30 hover:shadow-xl hover:shadow-cyan-500/50'
                          }`}
                        style={
                          !status.loading && isFormValid() ? { backgroundSize: '200% 100%' } : {}
                        }
                      >
                        {/* Gradient animation */}
                        {!status.loading && isFormValid() && (
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                            animate={{
                              x: ['-100%', '100%'],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: 'linear',
                            }}
                          />
                        )}

                        <span className="relative flex items-center justify-center space-x-2">
                          {status.loading ? (
                            <>
                              <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                              />
                              <span>Đang gửi...</span>
                            </>
                          ) : (
                            <>
                              <span>Gửi Yêu Cầu</span>
                              <motion.svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                animate={!status.loading && isFormValid() ? { x: [0, 3, 0] } : {}}
                                transition={{ duration: 1.5, repeat: Infinity }}
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                                />
                              </motion.svg>
                            </>
                          )}
                        </span>
                      </motion.button>
                    </motion.div>
                  </form>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
