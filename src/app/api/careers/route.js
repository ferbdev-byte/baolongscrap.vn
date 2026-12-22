import { NextResponse } from 'next/server';
import { Resend } from 'resend';

import { checkRateLimit } from '@/src/lib/rateLimit';

// Initialize Resend with API key
const resend = new Resend(process.env.RESEND_API_KEY);

const escapeHtml = value =>
  String(value).replace(
    /[&<>"']/g,
    ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]
  );

// CVs only: checked by extension and MIME type on the server
const CV_TYPES = {
  pdf: ['application/pdf'],
  doc: ['application/msword'],
  docx: ['application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
};
const isAllowedCv = file => {
  const ext = file.name?.split('.').pop()?.toLowerCase();
  return Boolean(CV_TYPES[ext]?.includes(file.type));
};

// Email template for job application (all fields are user input, so escape them)
function getCareerEmailTemplate(fields) {
  const { name, email, phone, position } = Object.fromEntries(
    ['name', 'email', 'phone', 'position'].map(k => [k, escapeHtml(fields[k])])
  );
  const { hasCV } = fields;
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8" />
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; background-color: #f5f5f5; margin: 0; padding: 0; }
        .container { max-width: 600px; margin: 20px auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .header { background: linear-gradient(135deg, #0e7490 0%, #0369a1 100%); color: white; padding: 30px 20px; text-align: center; }
        .header h1 { margin: 0; font-size: 22px; }
        .header p { margin: 8px 0 0 0; opacity: 0.9; font-size: 14px; }
        .badge { display: inline-block; background: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.3); border-radius: 20px; padding: 4px 14px; font-size: 12px; font-weight: bold; margin-top: 8px; letter-spacing: 1px; text-transform: uppercase; }
        .content { padding: 30px 24px; }
        .field { margin-bottom: 18px; padding: 14px 16px; background: #f8fafc; border-radius: 8px; border-left: 4px solid #0e7490; }
        .label { font-weight: bold; color: #0e7490; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px; }
        .value { color: #1e293b; font-size: 16px; font-weight: 500; }
        .value a { color: #0e7490; text-decoration: none; }
        .cv-attached { background: #f0fdf4; border: 1px solid #86efac; border-radius: 8px; padding: 14px 16px; margin-top: 20px; }
        .cv-attached p { margin: 0; color: #166534; font-size: 14px; font-weight: 600; }
        .no-cv { background: #fefce8; border: 1px solid #fde047; border-radius: 8px; padding: 14px 16px; margin-top: 20px; }
        .no-cv p { margin: 0; color: #854d0e; font-size: 14px; }
        .footer { text-align: center; padding: 20px; background: #f1f5f9; color: #64748b; font-size: 12px; border-top: 1px solid #e2e8f0; }
        .footer a { color: #0e7490; text-decoration: none; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>📋 Hồ Sơ Ứng Tuyển Mới</h1>
          <p>Bảo Long Scrap - An Giang</p>
          <span class="badge">🔔 Cần Xem Xét</span>
        </div>

        <div class="content">
          <p style="color:#475569; margin-top:0;">Có một ứng viên mới vừa nộp hồ sơ qua website <strong>baolongscrap.vn</strong>. Vui lòng xem xét và phản hồi sớm.</p>

          <div class="field">
            <div class="label">👤 Họ và Tên</div>
            <div class="value">${name}</div>
          </div>

          <div class="field">
            <div class="label">📱 Số Điện Thoại</div>
            <div class="value"><a href="tel:${phone}">${phone}</a></div>
          </div>

          <div class="field">
            <div class="label">📧 Email Ứng Viên</div>
            <div class="value"><a href="mailto:${email}">${email}</a></div>
          </div>

          <div class="field">
            <div class="label">💼 Vị Trí Ứng Tuyển</div>
            <div class="value">${position}</div>
          </div>

          ${
            hasCV
              ? `<div class="cv-attached"><p>📎 CV đã được đính kèm trong email này. Vui lòng kiểm tra phần attachment bên dưới.</p></div>`
              : `<div class="no-cv"><p>⚠️ Ứng viên không đính kèm CV. Vui lòng liên hệ lại để yêu cầu gửi CV.</p></div>`
          }
        </div>

        <div class="footer">
          <p>Email được gửi tự động từ hệ thống <a href="https://baolongscrap.vn">baolongscrap.vn</a></p>
          <p>Thời gian: ${new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' })}</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

export async function POST(request) {
  try {
    // 1. Áp dụng Rate Limiting (Tối đa 3 requests / phút / IP)
    const rateLimitResponse = checkRateLimit(request, 'career_application', 3, 60000);
    if (rateLimitResponse) return rateLimitResponse;

    // Parse multipart form data (supports file upload)
    const formData = await request.formData();
    const name = formData.get('name');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const position = formData.get('position');
    const cvFile = formData.get('cv');

    // Validation
    if (!name || !email || !phone || !position) {
      return NextResponse.json(
        { error: 'Vui lòng điền đầy đủ thông tin bắt buộc (Họ tên, Email, SĐT, Vị trí).' },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Email không hợp lệ.' }, { status: 400 });
    }

    // File size validation (max 5MB)
    if (cvFile && cvFile.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { error: 'File CV quá lớn. Vui lòng chọn file dưới 5 MB.' },
        { status: 400 }
      );
    }

    if (cvFile && cvFile.size > 0 && !isAllowedCv(cvFile)) {
      return NextResponse.json(
        { error: 'Chỉ chấp nhận file CV định dạng PDF, DOC hoặc DOCX.' },
        { status: 400 }
      );
    }

    console.log('📋 New career application:', { name, email, phone, position });
    console.log('📎 CV file:', cvFile ? `${cvFile.name} (${cvFile.size} bytes)` : 'No CV');

    // Prepare CV attachment if provided
    let attachments = [];
    if (cvFile && cvFile.size > 0) {
      const buffer = Buffer.from(await cvFile.arrayBuffer());
      attachments = [
        {
          filename: cvFile.name,
          content: buffer,
        },
      ];
      console.log('✅ CV attachment prepared:', cvFile.name);
    }

    // Generate unique timestamp to prevent Gmail threading
    const timestamp = new Date().toLocaleString('vi-VN', {
      timeZone: 'Asia/Ho_Chi_Minh',
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });

    // Send email to company via Resend (with CV attached)
    const { data, error } = await resend.emails.send({
      from: process.env.EMAIL_FROM || 'onboarding@resend.dev',
      to: ['baolongscrap@gmail.com'],
      subject: `📋 Ứng tuyển [${timestamp}]: ${position} - ${name}`,
      html: getCareerEmailTemplate({ name, email, phone, position, hasCV: attachments.length > 0 }),
      reply_to: email,
      attachments,
    });

    if (error) {
      console.error('❌ Resend error:', error);
      return NextResponse.json(
        { error: 'Gửi email thất bại. Vui lòng thử lại hoặc liên hệ trực tiếp: 087.678.9252' },
        { status: 500 }
      );
    }

    console.log('✅ Career application email sent! ID:', data?.id);

    return NextResponse.json(
      {
        success: true,
        message: 'Hồ sơ của bạn đã được gửi thành công! Chúng tôi sẽ liên hệ lại sớm.',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('❌ Unexpected error in careers API:', error);
    return NextResponse.json(
      { error: 'Có lỗi xảy ra. Vui lòng thử lại sau hoặc liên hệ: 087.678.9252' },
      { status: 500 }
    );
  }
}
