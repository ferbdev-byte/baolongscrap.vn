import { NextResponse } from 'next/server';
import { supabaseAdmin } from '../../../lib/supabase';
import { sendContactNotification } from '@/src/lib/telegram';
import xss from 'xss';
import { checkRateLimit } from '@/src/lib/rateLimit';
import { afterResponse, forwardToTracking } from '@/src/lib/trackingForward';

// The copy for tracking may need to wake a sleeping server (up to ~55 s) after the answer has been sent
export const maxDuration = 60;

// The Zalo Mini App (zalo-mini-app/) posts here cross-origin from Zalo's webview, or localhost in `zmp start`
const CORS_ORIGIN = /^(https:\/\/h5\.zdn\.vn|zbrowser:\/\/h5\.zdn\.vn|http:\/\/localhost(:\d+)?)$/;
const corsHeaders = request => {
  const origin = request.headers.get('origin');
  return origin && CORS_ORIGIN.test(origin)
    ? { 'Access-Control-Allow-Origin': origin, Vary: 'Origin' }
    : {};
};

// The Zalo Mini App (not localhost) marks its requests so tracking can tell them from the website's form
const ZALO_ORIGIN = /^(https:\/\/h5\.zdn\.vn|zbrowser:\/\/h5\.zdn\.vn)$/;
const sourceOf = request => (ZALO_ORIGIN.test(request.headers.get('origin') || '') ? 'ZALO' : 'FORM');

export function OPTIONS(request) {
  return new NextResponse(null, {
    status: 204,
    headers: {
      ...corsHeaders(request),
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '86400',
    },
  });
}

export async function POST(request) {
  const response = await handlePost(request);
  Object.entries(corsHeaders(request)).forEach(([k, v]) => response.headers.set(k, v));
  return response;
}

async function handlePost(request) {
  try {
    const body = await request.json();

    // Sanitize all inputs to prevent XSS (Defense in Depth)
    const name = xss(body.name || '');
    const email = xss(body.email || '');
    const phone = xss(body.phone || '');
    const service = xss(body.service || '');
    const message = xss(body.message || '');

    // Validation: the Zalo Mini App sends a phone instead of an email, so one of the two is enough
    if (!name || !message || (!email && !phone)) {
      return NextResponse.json(
        { error: 'Vui lòng điền đầy đủ thông tin bắt buộc (Họ tên, Email hoặc SĐT, Nội dung)' },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email && !emailRegex.test(email)) {
      return NextResponse.json({ error: 'Email không hợp lệ' }, { status: 400 });
    }
    if (phone && !/^[0-9+\s.()-]{8,15}$/.test(phone)) {
      return NextResponse.json({ error: 'Số điện thoại không hợp lệ' }, { status: 400 });
    }

    // Get request metadata
    const ip =
      request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown';
    const userAgent = request.headers.get('user-agent') || 'unknown';

    // Rate Limiting Logic
    const rateLimitResponse = checkRateLimit(request, 'contact_form', 3, 60000);
    if (rateLimitResponse) return rateLimitResponse;

    // A copy for the tracking system (the admin). It starts now so a sleeping server wakes while we save below, is off unless
    // TRACKING_API_URL and TRACKING_SITE_KEY are set, and can never fail this request: it always resolves.
    const forwarding = forwardToTracking({
      name: body.name,
      email: body.email,
      phone: body.phone,
      service: body.service,
      message: body.message,
      ip,
      source: sourceOf(request),
    }, { timeoutMs: 55000 });

    console.log('📥 Contact form submission:', { service }); // no name/e-mail in logs (personal data)

    // 1️⃣ SAVE TO DATABASE via Supabase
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

      return NextResponse.json(
        {
          error:
            'Có lỗi xảy ra khi xử lý yêu cầu. Vui lòng thử lại hoặc liên hệ trực tiếp: 087.6789.252',
        },
        { status: 500 }
      );
    }

    console.log('✅ Saved to database! ID:', dbResult[0].id);

    // 2️⃣ SEND EXPO PUSH NOTIFICATION
    console.log('📲 Sending Expo Push Notification...');
    const pushTitle = 'Khách hàng mới liên hệ';
    const pushBody = `${name} vừa gửi yêu cầu: ${service || 'Không rõ dịch vụ'}`;
    import('@/src/lib/pushNotifications')
      .then(({ sendExpoPushNotifications }) => {
        sendExpoPushNotifications(pushTitle, pushBody, { contactId: dbResult[0].id }).catch(err =>
          console.error('Push Error:', err)
        );
      })
      .catch(err => console.log('Failed to load push module', err));

    // 3️⃣ SEND TELEGRAM NOTIFICATION
    console.log('🚀 Sending Telegram notification...');
    await sendContactNotification(
      { name, email, phone, service, message, ip_address: ip },
      dbResult[0].id
    );

    // Give the copy a few seconds to land before answering; whatever happens, the visitor's request is already saved above.
    // A slow copy (a sleeping tracking server) keeps going after the answer, so it is not lost.
    await Promise.race([forwarding, new Promise(resolve => setTimeout(resolve, 4000))]);
    afterResponse(forwarding);

    // 4️⃣ SUCCESS RESPONSE
    return NextResponse.json(
      {
        success: true,
        message: 'Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi trong 24 giờ.',
        data: {
          id: dbResult[0].id,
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
