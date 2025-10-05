import { NextResponse } from 'next/server';
import { 
  checkRateLimit, 
  sanitizeInput, 
  isValidEmail, 
  isValidPhone,
  getClientIP,
  checkContentSafety,
  logSecurityEvent
} from '@/src/utils/security';

export async function POST(request) {
  try {
    // Get client IP for rate limiting
    const clientIP = getClientIP(request);
    
    // Rate limiting - 10 requests per 10 minutes
    const rateLimitMax = parseInt(process.env.RATE_LIMIT_CONTACT_MAX || '10');
    const rateLimitWindow = parseInt(process.env.RATE_LIMIT_CONTACT_WINDOW || '600000');
    const rateLimit = checkRateLimit(clientIP, rateLimitMax, rateLimitWindow);
    
    if (!rateLimit.allowed) {
      logSecurityEvent('contact_rate_limit_exceeded', {
        ip: clientIP,
        retryAfter: rateLimit.retryAfter
      });
      
      return NextResponse.json(
        { 
          error: 'Quá nhiều yêu cầu. Vui lòng thử lại sau.',
          retryAfter: rateLimit.retryAfter
        },
        { 
          status: 429,
          headers: {
            'Retry-After': rateLimit.retryAfter.toString(),
            'X-RateLimit-Remaining': '0',
            'X-RateLimit-Reset': new Date(rateLimit.resetAt).toISOString()
          }
        }
      );
    }
    
    const body = await request.json();
    const { name, email, phone, service, message } = body;

    // Basic validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Vui lòng điền đầy đủ thông tin bắt buộc' },
        { status: 400 }
      );
    }

    // Sanitize inputs
    const sanitizedName = sanitizeInput(name);
    const sanitizedEmail = sanitizeInput(email);
    const sanitizedPhone = phone ? sanitizeInput(phone) : '';
    const sanitizedService = service ? sanitizeInput(service) : '';
    const sanitizedMessage = sanitizeInput(message);

    // Email validation
    if (!isValidEmail(sanitizedEmail)) {
      return NextResponse.json(
        { error: 'Email không hợp lệ' },
        { status: 400 }
      );
    }
    
    // Phone validation (if provided)
    if (sanitizedPhone && !isValidPhone(sanitizedPhone)) {
      return NextResponse.json(
        { error: 'Số điện thoại không hợp lệ' },
        { status: 400 }
      );
    }
    
    // Check content safety
    const safetyCheck = checkContentSafety(sanitizedMessage);
    if (!safetyCheck.safe) {
      logSecurityEvent('contact_suspicious_content', {
        ip: clientIP,
        threats: safetyCheck.threats
      });
      
      return NextResponse.json(
        { error: 'Nội dung không hợp lệ. Vui lòng kiểm tra lại.' },
        { status: 400 }
      );
    }

    // Log successful submission
    logSecurityEvent('contact_form_submitted', {
      ip: clientIP,
      email: sanitizedEmail
    });
    
    // Here you would typically:
    // 1. Save to database
    // 2. Send email notification
    // 3. Integrate with CRM
    
    // Log the sanitized data
    console.log('Contact Form Submission:', {
      name: sanitizedName,
      email: sanitizedEmail,
      phone: sanitizedPhone,
      service: sanitizedService,
      message: sanitizedMessage,
      timestamp: new Date().toISOString(),
      ip: clientIP
    });

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 1000));

    // You can integrate with email services like:
    // - SendGrid
    // - Nodemailer
    // - AWS SES
    // - Mailgun
    // etc.

    return NextResponse.json(
      { 
        success: true, 
        message: 'Cảm ơn bạn! Chúng tôi sẽ liên hệ lại trong thời gian sớm nhất.' 
      },
      { 
        status: 200,
        headers: {
          'X-RateLimit-Remaining': rateLimit.remaining.toString(),
          'X-RateLimit-Reset': new Date(rateLimit.resetAt).toISOString()
        }
      }
    );

  } catch (error) {
    console.error('Contact form error:', error);
    
    logSecurityEvent('contact_form_error', {
      error: error.message
    });
    
    return NextResponse.json(
      { error: 'Có lỗi xảy ra khi xử lý yêu cầu. Vui lòng thử lại sau.' },
      { status: 500 }
    );
  }
}

// OPTIONS handler for CORS preflight
export async function OPTIONS(request) {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': process.env.NEXT_PUBLIC_SITE_URL || '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '86400',
    },
  });
}