'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import emailjs from '@emailjs/browser';

export default function ContactForm() {
  const services = [
    'Tiêu hủy tài liệu văn phòng',
    'Tiêu hủy tài liệu mật',
    'Thu mua phế liệu',
    'Tiêu hủy thuốc hết hạn',
    'Tiêu hủy vật tư y tế',
    'Thu mua tài sản thanh lý',
    'Dịch vụ khác',
  ];

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      company: '',
      service: '',
      message: '',
    },
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  useEffect(() => {
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    if (publicKey) {
      emailjs.init(publicKey);
    }
  }, []);

  const onSubmit = async data => {
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;

    if (!serviceId || !templateId) {
      setSubmitStatus('error');
      setIsSubmitting(false);
      return;
    }

    const templateParams = {
      from_name: data.name,
      from_email: data.email,
      phone: data.phone || 'Không cung cấp',
      company: data.company || 'Không cung cấp',
      service: data.service || 'Không chọn',
      message: data.message,
      to_name: 'Bảo Long Scrap',
      subject: 'Yêu cầu tư vấn từ website',
    };

    try {
      // Send email via EmailJS
      await emailjs.send(serviceId, templateId, templateParams);

      // Save to database via API
      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: data.name,
            email: data.email,
            phone: data.phone,
            company: data.company,
            service: data.service,
            message: data.message,
          }),
        });

        if (response.ok) {
          console.log('✅ Contact saved to database');
        } else {
          console.error('⚠️ Failed to save to database');
        }
      } catch (dbError) {
        console.error('⚠️ Database save error:', dbError);
        // Don't fail the form submission if database save fails
      }

      setSubmitStatus('success');
      reset();
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => setSubmitStatus(null);

  if (submitStatus === 'success') {
    return (
      <div className="text-center space-y-6 animate-fade-in-up">
        <div className="relative mx-auto w-24 h-24 mb-6">
          <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full animate-pulse"></div>
          <div className="relative w-full h-full bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
            <svg
              className="w-12 h-12 text-white animate-bounce"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </div>
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-green-400">Cảm Ơn Bạn Đã Liên Hệ!</h3>
          <p className="text-slate-300 text-lg leading-relaxed">
            Chúng tôi đã nhận được thông tin và sẽ phản hồi trong vòng{' '}
            <span className="text-cyan-400 font-semibold">24 giờ</span>.
          </p>
        </div>
        <button
          onClick={handleReset}
          className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-slate-700 to-slate-800 text-white rounded-xl hover:from-slate-600 hover:to-slate-700 transition-all duration-300 border border-slate-600"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Gửi yêu cầu khác</span>
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 p-6 sm:p-8 lg:p-12">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Gửi yêu cầu tư vấn</h2>
          <p className="text-slate-300 text-sm sm:text-base">
            Để lại thông tin, chúng tôi sẽ liên hệ tư vấn miễn phí trong 24h
          </p>
        </div>

        {submitStatus === 'error' && (
          <div className="text-center p-6 bg-red-500/20 border border-red-400/30 text-red-300 rounded-xl mb-6">
            <div className="text-xl mb-2">❌ Gửi thất bại!</div>
            <p className="text-sm">Vui lòng thử lại hoặc liên hệ trực tiếp.</p>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-white" htmlFor="name">
                Họ và tên <span className="text-red-400">*</span>
              </label>
              <input
                id="name"
                type="text"
                {...register('name', {
                  required: 'Vui lòng nhập họ và tên',
                  minLength: { value: 2, message: 'Tên phải có ít nhất 2 ký tự' },
                })}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-300 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent"
                placeholder="Nhập họ và tên của bạn"
              />
              {errors.name && <p className="text-red-400 text-sm">{errors.name.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-white" htmlFor="email">
                Email <span className="text-red-400">*</span>
              </label>
              <input
                id="email"
                type="email"
                {...register('email', {
                  required: 'Vui lòng nhập email',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Email không hợp lệ',
                  },
                })}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-300 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent"
                placeholder="example@email.com"
              />
              {errors.email && <p className="text-red-400 text-sm">{errors.email.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-white" htmlFor="phone">
                Số điện thoại <span className="text-red-400">*</span>
              </label>
              <input
                id="phone"
                type="tel"
                {...register('phone', {
                  required: 'Vui lòng nhập số điện thoại',
                  pattern: {
                    value: /^\+?[0-9\s()-]{10,15}$/,
                    message: 'Số điện thoại không hợp lệ',
                  },
                })}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-300 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent"
                placeholder="0123 456 789"
              />
              {errors.phone && <p className="text-red-400 text-sm">{errors.phone.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-white" htmlFor="company">
                Công ty/Tổ chức
              </label>
              <input
                id="company"
                type="text"
                {...register('company')}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-300 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent"
                placeholder="Tên công ty hoặc tổ chức"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-white" htmlFor="service">
              Dịch vụ quan tâm <span className="text-red-400">*</span>
            </label>
            <select
              id="service"
              {...register('service', { required: 'Vui lòng chọn dịch vụ' })}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent"
            >
              <option value="" className="bg-slate-800 text-white">
                Chọn dịch vụ
              </option>
              {services.map((service, index) => (
                <option key={index} value={service} className="bg-slate-800 text-white">
                  {service}
                </option>
              ))}
            </select>
            {errors.service && <p className="text-red-400 text-sm">{errors.service.message}</p>}
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-white" htmlFor="message">
              Tin nhắn <span className="text-red-400">*</span>
            </label>
            <textarea
              id="message"
              {...register('message', {
                required: 'Vui lòng nhập tin nhắn',
                minLength: { value: 10, message: 'Tin nhắn phải có ít nhất 10 ký tự' },
              })}
              rows={5}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-300 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent resize-none"
              placeholder="Mô tả chi tiết nhu cầu của bạn..."
            />
            {errors.message && <p className="text-red-400 text-sm">{errors.message.message}</p>}
          </div>

          <div className="text-center pt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`
                inline-flex items-center justify-center px-8 py-4 rounded-2xl font-bold text-white text-lg
                transition-all duration-300 transform hover:scale-105 hover:shadow-2xl min-w-[200px]
                ${
                  isSubmitting
                    ? 'bg-slate-600 cursor-not-allowed'
                    : 'bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-700 hover:from-cyan-400 hover:via-blue-500 hover:to-purple-600 shadow-xl'
                }
              `}
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                  Đang gửi...
                </>
              ) : (
                'Gửi yêu cầu tư vấn'
              )}
            </button>
          </div>

          <div className="text-center text-sm text-slate-400 space-y-2">
            <p className="flex items-center justify-center space-x-2">
              <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Thông tin của bạn được bảo mật tuyệt đối</span>
            </p>
            <p>Chúng tôi cam kết phản hồi trong vòng 24 giờ làm việc</p>
          </div>
        </form>
      </div>
    </div>
  );
}
