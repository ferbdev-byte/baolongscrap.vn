'use client';
import { useState, useEffect } from 'react';
import LoadingSpinner from '@/src/components/Loading/LoadingSpinner';
import { useId } from '@/src/utils/accessibility';

export default function ContactForm() {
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
      // Simulate API call - Thay thế bằng endpoint thực tế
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

      // Auto-hide error message after 5 seconds
      setTimeout(() => {
        setStatus(prev => ({ ...prev, error: null }));
      }, 5000);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 md:p-8 hover-lift">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Gửi yêu cầu tư vấn
        </h3>
        <p className="text-gray-600 dark:text-gray-300">
          Điền thông tin bên dưới để nhận được tư vấn miễn phí từ chuyên gia của chúng tôi
        </p>
      </div>

      {/* Success Message */}
      {status.success && (
        <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg animate-fadeIn">
          <div className="flex items-center">
            <svg
              className="w-5 h-5 text-green-500 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span className="text-green-800 dark:text-green-200 font-medium">
              Cảm ơn bạn đã gửi thông tin! Chúng tôi sẽ liên hệ lại trong thời gian sớm nhất.
            </span>
          </div>
        </div>
      )}

      {/* Error Message */}
      {status.error && (
        <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg animate-fadeIn">
          <div className="flex items-center">
            <svg
              className="w-5 h-5 text-red-500 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span className="text-red-800 dark:text-red-200 font-medium">{status.error}</span>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6" noValidate>
        {/* Name Field */}
        <div>
          <label
            htmlFor={nameId}
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            Họ và tên{' '}
            <span className="text-red-500" aria-label="bắt buộc">
              *
            </span>
          </label>
          <input
            type="text"
            id={nameId}
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 transition-all duration-200 dark:bg-gray-700 dark:text-white ${
              fieldErrors.name && touchedFields.name
                ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                : 'border-gray-300 dark:border-gray-600 focus:ring-blue-500 focus:border-blue-500'
            }`}
            placeholder="Nhập họ và tên của bạn"
            aria-invalid={fieldErrors.name && touchedFields.name ? 'true' : 'false'}
            aria-describedby={
              fieldErrors.name && touchedFields.name ? `${nameId}-error` : undefined
            }
          />
          {fieldErrors.name && touchedFields.name && (
            <p
              id={`${nameId}-error`}
              className="mt-1 text-sm text-red-600 dark:text-red-400 animate-fadeIn"
              role="alert"
            >
              {fieldErrors.name}
            </p>
          )}
        </div>

        {/* Email Field */}
        <div>
          <label
            htmlFor={emailId}
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            Email{' '}
            <span className="text-red-500" aria-label="bắt buộc">
              *
            </span>
          </label>
          <input
            type="email"
            id={emailId}
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 transition-all duration-200 dark:bg-gray-700 dark:text-white ${
              fieldErrors.email && touchedFields.email
                ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                : 'border-gray-300 dark:border-gray-600 focus:ring-blue-500 focus:border-blue-500'
            }`}
            placeholder="Nhập địa chỉ email của bạn"
            aria-invalid={fieldErrors.email && touchedFields.email ? 'true' : 'false'}
            aria-describedby={
              fieldErrors.email && touchedFields.email ? `${emailId}-error` : undefined
            }
          />
          {fieldErrors.email && touchedFields.email && (
            <p
              id={`${emailId}-error`}
              className="mt-1 text-sm text-red-600 dark:text-red-400 animate-fadeIn"
              role="alert"
            >
              {fieldErrors.email}
            </p>
          )}
        </div>

        {/* Phone Field */}
        <div>
          <label
            htmlFor={phoneId}
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            Số điện thoại{' '}
            <span className="text-red-500" aria-label="bắt buộc">
              *
            </span>
          </label>
          <input
            type="tel"
            id={phoneId}
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 transition-all duration-200 dark:bg-gray-700 dark:text-white ${
              fieldErrors.phone && touchedFields.phone
                ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                : 'border-gray-300 dark:border-gray-600 focus:ring-blue-500 focus:border-blue-500'
            }`}
            placeholder="Nhập số điện thoại của bạn"
            aria-invalid={fieldErrors.phone && touchedFields.phone ? 'true' : 'false'}
            aria-describedby={
              fieldErrors.phone && touchedFields.phone ? `${phoneId}-error` : undefined
            }
          />
          {fieldErrors.phone && touchedFields.phone && (
            <p
              id={`${phoneId}-error`}
              className="mt-1 text-sm text-red-600 dark:text-red-400 animate-fadeIn"
              role="alert"
            >
              {fieldErrors.phone}
            </p>
          )}
        </div>

        {/* Service Field */}
        <div>
          <label
            htmlFor={serviceId}
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            Dịch vụ quan tâm{' '}
            <span className="text-red-500" aria-label="bắt buộc">
              *
            </span>
          </label>
          <select
            id={serviceId}
            name="service"
            required
            value={formData.service}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 transition-all duration-200 dark:bg-gray-700 dark:text-white ${
              fieldErrors.service && touchedFields.service
                ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                : 'border-gray-300 dark:border-gray-600 focus:ring-blue-500 focus:border-blue-500'
            }`}
            aria-invalid={fieldErrors.service && touchedFields.service ? 'true' : 'false'}
            aria-describedby={
              fieldErrors.service && touchedFields.service ? `${serviceId}-error` : undefined
            }
          >
            <option value="">-- Chọn dịch vụ quan tâm --</option>
            {services.map((service, index) => (
              <option key={index} value={service}>
                {service}
              </option>
            ))}
          </select>
          {fieldErrors.service && touchedFields.service && (
            <p
              id={`${serviceId}-error`}
              className="mt-1 text-sm text-red-600 dark:text-red-400 animate-fadeIn"
              role="alert"
            >
              {fieldErrors.service}
            </p>
          )}
        </div>

        {/* Message Field */}
        <div>
          <label
            htmlFor={messageId}
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            Nội dung{' '}
            <span className="text-red-500" aria-label="bắt buộc">
              *
            </span>
          </label>
          <textarea
            id={messageId}
            name="message"
            required
            rows="4"
            value={formData.message}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 transition-all duration-200 resize-none dark:bg-gray-700 dark:text-white ${
              fieldErrors.message && touchedFields.message
                ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                : 'border-gray-300 dark:border-gray-600 focus:ring-blue-500 focus:border-blue-500'
            }`}
            placeholder="Mô tả chi tiết yêu cầu của bạn..."
            aria-invalid={fieldErrors.message && touchedFields.message ? 'true' : 'false'}
            aria-describedby={
              fieldErrors.message && touchedFields.message ? `${messageId}-error` : undefined
            }
          />
          {fieldErrors.message && touchedFields.message && (
            <p
              id={`${messageId}-error`}
              className="mt-1 text-sm text-red-600 dark:text-red-400 animate-fadeIn"
              role="alert"
            >
              {fieldErrors.message}
            </p>
          )}
          <div className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            {formData.message.length}/500 ký tự
          </div>
        </div>

        {/* Submit Button */}
        <div>
          <button
            type="submit"
            disabled={status.loading || !isFormValid()}
            className={`w-full flex items-center justify-center py-3 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 font-medium button-press ${
              status.loading || !isFormValid()
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 hover:shadow-lg transform hover:-translate-y-0.5'
            } text-white`}
          >
            {status.loading ? (
              <>
                <LoadingSpinner size="sm" color="white" className="mr-2" />
                Đang gửi yêu cầu...
              </>
            ) : (
              <>
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
                Gửi yêu cầu tư vấn
              </>
            )}
          </button>
        </div>
      </form>

      {/* Contact Info */}
      <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div className="flex flex-col items-center">
            <svg
              className="w-6 h-6 text-blue-600 mb-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
            <span className="text-sm text-gray-600 dark:text-gray-300">Hotline</span>
            <span className="font-medium text-gray-900 dark:text-white">0909 123 456</span>
          </div>

          <div className="flex flex-col items-center">
            <svg
              className="w-6 h-6 text-blue-600 mb-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
            <span className="text-sm text-gray-600 dark:text-gray-300">Email</span>
            <span className="font-medium text-gray-900 dark:text-white">info@baolongscrap.vn</span>
          </div>

          <div className="flex flex-col items-center">
            <svg
              className="w-6 h-6 text-blue-600 mb-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span className="text-sm text-gray-600 dark:text-gray-300">Thời gian</span>
            <span className="font-medium text-gray-900 dark:text-white">8:00 - 17:00</span>
          </div>
        </div>
      </div>
    </div>
  );
}
