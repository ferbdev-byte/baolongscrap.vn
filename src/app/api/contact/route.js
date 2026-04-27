import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { supabaseAdmin } from '../../../lib/supabase';

// Initialize Resend với API key
const resendApiKey = process.env.RESEND_API_KEY || 're_placeholder';
const resend = new Resend(resendApiKey);

// Email template đẹp
function getEmailTemplate(data) {
  const { name, email, phone, service, message } = data;

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { 
          font-family: Arial, sans-serif; 
          line-height: 1.6; 
          color: #333; 
          background-color: #f5f5f5;
        }
        .container { 
          max-width: 600px; 
          margin: 20px auto; 
          background: white;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        .header { 
          background: linear-gradient(135deg, #16a34a 0%, #15803d 100%);
          color: white; 
          padding: 30px 20px; 
          text-align: center; 
        }
        .header h1 { margin: 0; font-size: 24px; }
        .header p { margin: 10px 0 0 0; opacity: 0.9; }
        .content { 
          padding: 30px 20px; 
          background: #ffffff;
        }
        .field { 
          margin-bottom: 20px; 
          padding: 15px;
          background: #f9fafb;
          border-radius: 8px;
          border-left: 4px solid #16a34a;
        }
        .label { 
          font-weight: bold; 
          color: #16a34a; 
          font-size: 14px;
          text-transform: uppercase;
          margin-bottom: 5px;
        }
        .value { 
          color: #374151; 
          font-size: 16px;
          margin-top: 5px;
        }
        .message-box {
          background: #fff;
          border: 2px solid #e5e7eb;
          border-radius: 8px;
          padding: 15px;
          white-space: pre-wrap;
        }
        .footer { 
          text-align: center; 
          padding: 20px;
          background: #f9fafb;
          color: #6b7280; 
          font-size: 12px; 
          border-top: 1px solid #e5e7eb;
        }
        .footer a {
          color: #16a34a;
          text-decoration: none;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🔔 Liên hệ mới từ Website</h1>
          <p>Bảo Long Scrap - Kiên Giang</p>
        </div>
        
        <div class="content">
          <div class="field">
            <div class="label">👤 Họ và tên</div>
            <div class="value">${name}</div>
          </div>
          
          <div class="field">
            <div class="label">📧 Email</div>
            <div class="value"><a href="mailto:${email}">${email}</a></div>
          </div>
          
          <div class="field">
            <div class="label">📱 Số điện thoại</div>
            <div class="value">${phone || 'Không cung cấp'}</div>
          </div>
          
          <div class="field">
            <div class="label">🏷️ Dịch vụ quan tâm</div>
            <div class="value">${service || 'Tư vấn chung'}</div>
          </div>
          
          <div class="field">
            <div class="label">💬 Nội dung</div>
            <div class="message-box">${message}</div>
          </div>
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
    const body = await request.json();
    const { name, email, phone, service, message } = body;

    // Validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Vui lòng điền đầy đủ thông tin bắt buộc (Họ tên, Email, Nội dung)' },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Email không hợp lệ' }, { status: 400 });
    }

    // Get request metadata
    const ip =
      request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown';
    const userAgent = request.headers.get('user-agent') || 'unknown';

    console.log('📥 Contact form submission:', { name, email, service });

    // 1️⃣ SEND EMAIL via Resend
    console.log('📧 Sending email via Resend...');

    let emailResult;
    let emailError;

    try {
      // Generate unique timestamp to prevent Gmail threading
      const timestamp = new Date().toLocaleString('vi-VN', {
        timeZone: 'Asia/Ho_Chi_Minh',
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      });

      const emailData = await resend.emails.send({
        from: process.env.EMAIL_FROM || 'onboarding@resend.dev',
        to: [process.env.EMAIL_TO || 'baolongscrap@gmail.com'],
        subject: `🔔 [${timestamp}] Liên hệ từ ${name} - ${service || 'Tư vấn chung'}`,
        html: getEmailTemplate({ name, email, phone, service, message }),
        reply_to: email,
      });

      emailResult = emailData.data;
      emailError = emailData.error;

      if (emailError) {
        console.error('❌ Email error:', emailError);
      } else {
        console.log('✅ Email sent successfully! ID:', emailResult?.id);
      }
    } catch (err) {
      console.error('❌ Email exception:', err);
      emailError = err;
    }

    // 2️⃣ SAVE TO DATABASE via Supabase
    console.log('💾 Saving to Supabase database...');

    const { data: dbResult, error: dbError } = await supabaseAdmin
      .from('contacts')
      .insert([
        {
          name,
          email,
          phone: phone || null,
          service: service || null,
          message,
          status: 'new',
          ip_address: ip,
          user_agent: userAgent,
        },
      ])
      .select();

    if (dbError) {
      console.error('❌ Database error:', dbError);

      // Nếu email đã gửi thành công nhưng database fail
      if (!emailError) {
        return NextResponse.json(
          {
            success: true,
            message:
              'Email đã được gửi, nhưng có lỗi khi lưu vào database. Chúng tôi đã ghi nhận thông tin của bạn qua email.',
            warning: 'database_error',
          },
          { status: 200 }
        );
      }

      // Cả email và database đều fail
      return NextResponse.json(
        {
          error:
            'Có lỗi xảy ra khi xử lý yêu cầu. Vui lòng thử lại hoặc liên hệ trực tiếp: 087.6789.252',
        },
        { status: 500 }
      );
    }

    console.log('✅ Saved to database! ID:', dbResult[0].id);

    // 3️⃣ SUCCESS RESPONSE
    return NextResponse.json(
      {
        success: true,
        message: 'Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi trong 24 giờ.',
        data: {
          id: dbResult[0].id,
          emailId: emailResult?.id,
          timestamp: new Date().toISOString(),
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('❌ Unexpected error:', error);

    return NextResponse.json(
      { error: 'Có lỗi xảy ra. Vui lòng thử lại sau hoặc liên hệ: 087.6789.252' },
      { status: 500 }
    );
  }
}
