import { NextResponse } from 'next/server';

// Khởi tạo In-memory store cho Rate Limiter
// Lưu ý: Trong môi trường Serverless (như Vercel), Map này có thể bị reset khi cold start.
// Tuy nhiên nó vẫn rất hiệu quả để chống spam/burst traffic trong 1 instance.
const rateLimits = new Map();

/**
 * Hàm kiểm tra Rate Limit dùng chung.
 *
 * @param {Request} request - Next.js Request object
 * @param {string} actionType - Phân loại hành động (vd: 'tracking', 'contact', 'blog_view')
 * @param {number} maxRequests - Số request tối đa cho phép
 * @param {number} windowMs - Khoảng thời gian giới hạn (milliseconds)
 * @returns {NextResponse|null} - Trả về NextResponse lỗi 429 nếu bị rate limit, ngược lại null
 */
export function checkRateLimit(request, actionType, maxRequests = 5, windowMs = 60000) {
  // 1. Lấy IP của người dùng
  const ip =
    request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown';

  // 2. Tạo khóa duy nhất cho IP và Loại Hành Động
  const key = `${ip}_${actionType}`;

  const now = Date.now();
  const windowStart = now - windowMs;

  // 3. Lấy thông tin request của khóa này
  const requestData = rateLimits.get(key) || { count: 0, startTime: now };

  if (requestData.startTime < windowStart) {
    // Nếu đã qua khoảng thời gian windowMs, reset lại bộ đếm
    requestData.count = 1;
    requestData.startTime = now;
  } else {
    // Nếu vẫn trong khoảng thời gian, tăng bộ đếm
    requestData.count += 1;
  }

  // 4. Lưu lại thông tin
  rateLimits.set(key, requestData);

  // 5. Kiểm tra nếu vượt quá giới hạn
  if (requestData.count > maxRequests) {
    console.warn(`⚠️ Rate limit exceeded for IP: ${ip} on action: ${actionType}`);
    return NextResponse.json(
      { error: 'Bạn đã gửi quá nhiều yêu cầu. Vui lòng thử lại sau ít phút.' },
      { status: 429 }
    );
  }

  return null; // An toàn, tiếp tục xử lý request
}
