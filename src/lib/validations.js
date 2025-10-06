/**
 * Validation Schemas for Form Inputs
 * Uses Zod for runtime type checking and validation
 */

import { z } from 'zod';

/**
 * Contact Form Schema
 */
export const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, 'Tên phải có ít nhất 2 ký tự')
    .max(100, 'Tên không được vượt quá 100 ký tự')
    .regex(/^[a-zA-ZÀ-ỹ\s]+$/, 'Tên chỉ được chứa chữ cái và khoảng trắng')
    .trim(),

  email: z
    .string()
    .email('Email không hợp lệ')
    .min(5, 'Email phải có ít nhất 5 ký tự')
    .max(255, 'Email không được vượt quá 255 ký tự')
    .toLowerCase()
    .trim(),

  phone: z
    .string()
    .regex(
      /^(\+84|0)[1-9]\d{8,9}$/,
      'Số điện thoại không hợp lệ (định dạng: 0xxxxxxxxx hoặc +84xxxxxxxxx)'
    )
    .trim()
    .optional()
    .or(z.literal('')),

  subject: z
    .string()
    .min(5, 'Tiêu đề phải có ít nhất 5 ký tự')
    .max(200, 'Tiêu đề không được vượt quá 200 ký tự')
    .trim(),

  message: z
    .string()
    .min(10, 'Nội dung phải có ít nhất 10 ký tự')
    .max(2000, 'Nội dung không được vượt quá 2000 ký tự')
    .trim(),

  // Honeypot field for bot detection
  website: z.string().max(0).optional(),
});

/**
 * Newsletter Subscription Schema
 */
export const newsletterSchema = z.object({
  email: z.string().email('Email không hợp lệ').toLowerCase().trim(),
});

/**
 * Quote Request Schema
 */
export const quoteRequestSchema = z.object({
  name: z
    .string()
    .min(2, 'Tên phải có ít nhất 2 ký tự')
    .max(100, 'Tên không được vượt quá 100 ký tự')
    .trim(),

  email: z.string().email('Email không hợp lệ').toLowerCase().trim(),

  phone: z
    .string()
    .regex(/^(\+84|0)[1-9]\d{8,9}$/, 'Số điện thoại không hợp lệ')
    .trim(),

  company: z
    .string()
    .min(2, 'Tên công ty phải có ít nhất 2 ký tự')
    .max(200, 'Tên công ty không được vượt quá 200 ký tự')
    .trim()
    .optional(),

  serviceType: z.enum(
    ['document-destruction', 'electronic-waste', 'metal-scrap', 'agricultural-waste', 'other'],
    {
      errorMap: () => ({ message: 'Vui lòng chọn loại dịch vụ' }),
    }
  ),

  quantity: z
    .string()
    .min(1, 'Vui lòng nhập số lượng ước tính')
    .max(100, 'Số lượng không được vượt quá 100 ký tự')
    .trim(),

  message: z
    .string()
    .min(10, 'Nội dung phải có ít nhất 10 ký tự')
    .max(2000, 'Nội dung không được vượt quá 2000 ký tự')
    .trim(),

  // Honeypot
  website: z.string().max(0).optional(),
});

/**
 * Job Application Schema
 */
export const jobApplicationSchema = z.object({
  fullName: z
    .string()
    .min(2, 'Họ tên phải có ít nhất 2 ký tự')
    .max(100, 'Họ tên không được vượt quá 100 ký tự')
    .trim(),

  email: z.string().email('Email không hợp lệ').toLowerCase().trim(),

  phone: z
    .string()
    .regex(/^(\+84|0)[1-9]\d{8,9}$/, 'Số điện thoại không hợp lệ')
    .trim(),

  position: z.string().min(2, 'Vui lòng chọn vị trí ứng tuyển').max(100).trim(),

  experience: z
    .number()
    .min(0, 'Số năm kinh nghiệm không được âm')
    .max(50, 'Số năm kinh nghiệm không hợp lệ')
    .int('Số năm kinh nghiệm phải là số nguyên'),

  coverLetter: z
    .string()
    .min(50, 'Thư xin việc phải có ít nhất 50 ký tự')
    .max(5000, 'Thư xin việc không được vượt quá 5000 ký tự')
    .trim(),

  // Honeypot
  website: z.string().max(0).optional(),
});

/**
 * Type exports for TypeScript support (when migrated)
 * For now, these are commented out as we're using JavaScript
 */
// export type ContactFormData = z.infer<typeof contactFormSchema>
// export type NewsletterData = z.infer<typeof newsletterSchema>
// export type QuoteRequestData = z.infer<typeof quoteRequestSchema>
// export type JobApplicationData = z.infer<typeof jobApplicationSchema>

/**
 * Validation helper function
 * @param schema - Zod schema to validate against
 * @param data - Data to validate
 * @returns Validation result
 */
export function validateData(schema, data) {
  try {
    const validated = schema.parse(data);
    return { success: true, data: validated, errors: null };
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errors = error.errors.reduce((acc, err) => {
        const field = err.path.join('.');
        acc[field] = err.message;
        return acc;
      }, {});

      return { success: false, data: null, errors };
    }

    return {
      success: false,
      data: null,
      errors: { _form: 'Đã xảy ra lỗi khi xác thực dữ liệu' },
    };
  }
}

/**
 * Sanitize string input
 * Remove potential XSS attacks
 */
export function sanitizeString(input) {
  if (typeof input !== 'string') return input;

  return input
    .replace(/[<>]/g, '') // Remove < and >
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+\s*=/gi, '') // Remove event handlers like onclick=
    .trim();
}

/**
 * Sanitize all string fields in an object
 */
export function sanitizeObject(obj) {
  if (typeof obj !== 'object' || obj === null) return obj;

  const sanitized = {};

  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === 'string') {
      sanitized[key] = sanitizeString(value);
    } else if (typeof value === 'object' && value !== null) {
      sanitized[key] = sanitizeObject(value);
    } else {
      sanitized[key] = value;
    }
  }

  return sanitized;
}
