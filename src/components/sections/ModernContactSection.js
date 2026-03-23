'use client';
import { useState, useEffect, useId } from 'react';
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
  ChevronDown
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

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const uniqueId = useId();
  const nameId = `${uniqueId}-name`;
  const emailId = `${uniqueId}-email`;
  const phoneId = `${uniqueId}-phone`;
  const serviceId = `${uniqueId}-service`;
  const messageId = `${uniqueId}-message`;

  const services = [
    'Tiêu hủy tài liệu định kỳ',
    'Thu mua phế phẩm nông nghiệp',
    'Xử lý chất thải nguy hại',
    'Thu hồi pin cũ',
    'Tiêu hủy thuốc hết hạn',
    'Dịch vụ khác',
  ];

  const contactInfo = [
    {
      icon: <Building2 className="w-6 h-6" />,
      title: 'Địa chỉ văn phòng',
      content: 'A17-36A đường số 02, KDC Nam An Hòa',
      subContent: 'Phường An Hòa, TP. Rạch Giá, Tỉnh Kiên Giang',
      color: 'blue',
      gradient: 'from-blue-500/20 to-indigo-500/20',
      iconColor: 'text-blue-400',
      delay: 0.1
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email liên hệ',
      content: 'info@baolongscrap.vn',
      subContent: 'Phản hồi trong vòng 24h',
      color: 'cyan',
      gradient: 'from-cyan-500/20 to-blue-500/20',
      iconColor: 'text-cyan-400',
      delay: 0.2
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Hotline 24/7',
      content: '(+84) 876 789 252',
      subContent: 'Hỗ trợ khách hàng liên tục',
      color: 'emerald',
      gradient: 'from-emerald-500/20 to-teal-500/20',
      iconColor: 'text-emerald-400',
      delay: 0.3
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Giờ làm việc',
      content: 'Thứ 2 - Thứ 6',
      subContent: '8:00 Sáng - 5:00 Chiều',
      color: 'purple',
      gradient: 'from-purple-500/20 to-pink-500/20',
      iconColor: 'text-purple-400',
      delay: 0.4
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
        else if (!phoneRegex.test(value.replace(/\s/g, ''))) errors.phone = 'Số điện thoại không hợp lệ (10-11 chữ số)';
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
      setStatus({ loading: false, success: false, error: 'Vui lòng kiểm tra và sửa các lỗi trong form' });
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
      setStatus({ loading: false, success: false, error: error.message || 'Có lỗi xảy ra. Vui lòng thử lại sau.' });
      setTimeout(() => setStatus(prev => ({ ...prev, error: null })), 5000);
    }
  };

  return (
    <section className="relative min-h-screen bg-[#020617] text-slate-200 overflow-hidden pt-32 pb-24 font-sans">
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] mix-blend-screen translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-emerald-600/10 rounded-full blur-[120px] mix-blend-screen -translate-x-1/3 translate-y-1/3" />
        <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] bg-cyan-600/5 rounded-full blur-[150px] mix-blend-screen -translate-x-1/2 -translate-y-1/2" />
        
        {/* Subtle Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-16 lg:mb-24">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700 backdrop-blur-sm text-slate-300 font-medium text-sm mb-6 shadow-xl"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            Hỗ Trợ Nhanh Chóng 24/7
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400 tracking-tight mb-6"
          >
            Sẵn Sàng Hỗ Trợ Bạn
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto font-light leading-relaxed"
          >
            Đội ngũ chuyên gia của Bảo Long Scrap luôn sẵn sàng lắng nghe và cung cấp giải pháp tối ưu nhất cho doanh nghiệp của bạn.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-10"
            >
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                <Leaf className="w-6 h-6 text-emerald-400" />
                Kết nối với chúng tôi
              </h2>
              <p className="text-slate-400 leading-relaxed">
                Cho dù bạn cần tiêu hủy tài liệu bảo mật, thu gom phế liệu hay có bất kỳ thắc mắc nào về dịch vụ của chúng tôi, đừng ngần ngại liên hệ nhé.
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
                  className="group relative p-6 rounded-2xl bg-slate-900/50 hover:bg-slate-800/80 border border-slate-800 hover:border-slate-700 transition-all duration-300 overflow-hidden"
                >
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${info.gradient} rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  
                  <div className="relative z-10 flex items-start gap-5">
                    <div className={`flex-shrink-0 w-12 h-12 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center ${info.iconColor} group-hover:scale-110 transition-transform duration-300 shadow-inner`}>
                      {info.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">{info.title}</h3>
                      <p className="text-slate-300 font-medium mb-1">{info.content}</p>
                      <p className="text-sm text-slate-500">{info.subContent}</p>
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
              className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-blue-900/20 to-emerald-900/20 border border-blue-500/20 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-emerald-500 opacity-50" />
              <div className="flex items-center gap-4 mb-3">
                <ShieldCheck className="w-8 h-8 text-emerald-400" />
                <h4 className="text-lg font-bold text-white">Cam kết từ Bảo Long</h4>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                Bảo mật tuyệt đối thông tin khách hàng. Hệ thống của chúng tôi đạt chuẩn ISO về quy trình tiêu hủy an toàn.
              </p>
            </motion.div>
          </div>

          {/* Right Column: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7 relative"
          >
            <div className="relative p-8 sm:p-10 rounded-[2rem] bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 shadow-2xl">
              {/* Form glowing effects */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-cyan-500/20 rounded-full blur-3xl" />

              <div className="relative z-10">
                <div className="mb-8">
                  <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">Gửi Lời Nhắn</h3>
                  <p className="text-slate-400">Điền thông tin chi tiết để chúng tôi phục vụ bạn tốt nhất.</p>
                </div>

                <AnimatePresence mode="wait">
                  {status.success && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, height: 0 }}
                      animate={{ opacity: 1, y: 0, height: 'auto' }}
                      exit={{ opacity: 0, y: -10, height: 0 }}
                      className="mb-8 p-5 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl flex items-start gap-4 overflow-hidden"
                    >
                      <CheckCircle2 className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-emerald-400 font-semibold mb-1">Gửi thành công!</h4>
                        <p className="text-emerald-200/80 text-sm">Cảm ơn bạn. Bộ phận CSKH sẽ liên hệ với bạn trong thời gian sớm nhất.</p>
                      </div>
                    </motion.div>
                  )}

                  {status.error && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, height: 0 }}
                      animate={{ opacity: 1, y: 0, height: 'auto' }}
                      exit={{ opacity: 0, y: -10, height: 0 }}
                      className="mb-8 p-5 bg-red-500/10 border border-red-500/30 rounded-2xl flex items-start gap-4 overflow-hidden"
                    >
                      <AlertCircle className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-red-400 font-semibold mb-1">Đã có lỗi xảy ra</h4>
                        <p className="text-red-200/80 text-sm">{status.error}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="grid sm:grid-cols-2 gap-6">
                    {/* Name Field */}
                    <div className="space-y-2">
                      <label htmlFor={nameId} className="block text-sm font-medium text-slate-300 ml-1">
                        Họ và tên <span className="text-red-400">*</span>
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
                          className={`w-full px-5 py-4 bg-slate-950/50 border rounded-xl text-white placeholder-slate-600 outline-none transition-all duration-300
                            ${fieldErrors.name && touchedFields.name
                              ? 'border-red-500/50 focus:border-red-500 focus:ring-4 focus:ring-red-500/10'
                              : focusedField === 'name'
                                ? 'border-cyan-500 focus:ring-4 focus:ring-cyan-500/10'
                                : 'border-slate-800 hover:border-slate-700'
                            }`}
                          placeholder="Nguyễn Văn A"
                        />
                      </div>
                      {fieldErrors.name && touchedFields.name && (
                        <p className="text-red-400 text-sm pl-1">{fieldErrors.name}</p>
                      )}
                    </div>

                    {/* Phone Field */}
                    <div className="space-y-2">
                      <label htmlFor={phoneId} className="block text-sm font-medium text-slate-300 ml-1">
                        Số điện thoại <span className="text-red-400">*</span>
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
                          className={`w-full px-5 py-4 bg-slate-950/50 border rounded-xl text-white placeholder-slate-600 outline-none transition-all duration-300
                            ${fieldErrors.phone && touchedFields.phone
                              ? 'border-red-500/50 focus:border-red-500 focus:ring-4 focus:ring-red-500/10'
                              : focusedField === 'phone'
                                ? 'border-cyan-500 focus:ring-4 focus:ring-cyan-500/10'
                                : 'border-slate-800 hover:border-slate-700'
                            }`}
                          placeholder="0909 123 456"
                        />
                      </div>
                      {fieldErrors.phone && touchedFields.phone && (
                        <p className="text-red-400 text-sm pl-1">{fieldErrors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    {/* Email Field */}
                    <div className="space-y-2">
                      <label htmlFor={emailId} className="block text-sm font-medium text-slate-300 ml-1">
                        Địa chỉ Email <span className="text-red-400">*</span>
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
                          className={`w-full px-5 py-4 bg-slate-950/50 border rounded-xl text-white placeholder-slate-600 outline-none transition-all duration-300
                            ${fieldErrors.email && touchedFields.email
                              ? 'border-red-500/50 focus:border-red-500 focus:ring-4 focus:ring-red-500/10'
                              : focusedField === 'email'
                                ? 'border-cyan-500 focus:ring-4 focus:ring-cyan-500/10'
                                : 'border-slate-800 hover:border-slate-700'
                            }`}
                          placeholder="example@email.com"
                        />
                      </div>
                      {fieldErrors.email && touchedFields.email && (
                        <p className="text-red-400 text-sm pl-1">{fieldErrors.email}</p>
                      )}
                    </div>

                    {/* Service Field */}
                    <div className="space-y-2">
                      <label htmlFor={serviceId} className="block text-sm font-medium text-slate-300 ml-1">
                        Dịch vụ <span className="text-red-400">*</span>
                      </label>
                      <div className="relative group">
                        <select
                          id={serviceId}
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          onFocus={() => handleFocus('service')}
                          className={`w-full px-5 py-4 bg-slate-950/50 border rounded-xl text-white outline-none transition-all duration-300 appearance-none cursor-pointer
                            ${fieldErrors.service && touchedFields.service
                              ? 'border-red-500/50 focus:border-red-500 focus:ring-4 focus:ring-red-500/10'
                              : focusedField === 'service'
                                ? 'border-cyan-500 focus:ring-4 focus:ring-cyan-500/10'
                                : 'border-slate-800 hover:border-slate-700'
                            } ${!formData.service ? 'text-slate-500' : ''}`}
                        >
                          <option value="" disabled hidden>-- Chọn dịch vụ --</option>
                          {services.map((service, idx) => (
                            <option key={idx} value={service} className="bg-slate-900 text-white">
                              {service}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none w-5 h-5" />
                      </div>
                      {fieldErrors.service && touchedFields.service && (
                        <p className="text-red-400 text-sm pl-1">{fieldErrors.service}</p>
                      )}
                    </div>
                  </div>

                  {/* Message Field */}
                  <div className="space-y-2">
                    <label htmlFor={messageId} className="block text-sm font-medium text-slate-300 ml-1">
                      Chi tiết yêu cầu <span className="text-red-400">*</span>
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
                        className={`w-full px-5 py-4 bg-slate-950/50 border rounded-xl text-white placeholder-slate-600 outline-none transition-all duration-300 resize-none
                          ${fieldErrors.message && touchedFields.message
                            ? 'border-red-500/50 focus:border-red-500 focus:ring-4 focus:ring-red-500/10'
                            : focusedField === 'message'
                              ? 'border-cyan-500 focus:ring-4 focus:ring-cyan-500/10'
                              : 'border-slate-800 hover:border-slate-700'
                          }`}
                        placeholder="Hãy mô tả rõ hơn về nhu cầu của bạn (số lượng, địa điểm, loại tài liệu...)"
                      />
                    </div>
                    <div className="flex justify-between items-center px-1">
                      {fieldErrors.message && touchedFields.message ? (
                        <p className="text-red-400 text-sm">{fieldErrors.message}</p>
                      ) : (
                        <span />
                      )}
                      <span className="text-xs text-slate-500 font-medium">
                        {formData.message.length}/500
                      </span>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={status.loading}
                      className={`relative w-full overflow-hidden rounded-xl font-bold text-lg py-4 transition-all duration-300 shadow-xl
                        ${status.loading
                          ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                          : 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white hover:from-cyan-500 hover:to-blue-500 hover:shadow-cyan-500/25 cursor-pointer transform hover:-translate-y-1'
                        }`}
                    >
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        {status.loading ? (
                          <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Đang gửi yêu cầu...
                          </>
                        ) : (
                          <>
                            Gửi Yêu Cầu Tư Vấn <Send className="w-5 h-5 ml-1" />
                          </>
                        )}
                      </span>
                    </button>
                    <p className="text-center text-slate-500 text-sm mt-4">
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
