import { NextResponse } from 'next/server';
import { supabase } from '@/src/lib/supabase';
import { checkRateLimit } from '@/src/lib/rateLimit';
import { fetchTrackingLookup, jobToTracking } from '@/src/lib/trackingContent';

// The free tracking server can need up to a minute to wake: a lookup waits for it instead of saying "not found"
export const maxDuration = 30;

// Khách hàng tra cứu bằng tracking_code.
// Tracking (the admin of this site) holds the jobs; the codes are made and managed there. The old Supabase table is only read while
// TRACKING_CONTENT is off. The client's name is never part of the answer.
export async function GET(request) {
  try {
    // Thêm Rate Limiting (Tối đa 10 lần tra cứu mỗi phút)
    const rateLimitResponse = checkRateLimit(request, 'tracking_lookup', 10, 60000);
    if (rateLimitResponse) return rateLimitResponse;

    const { searchParams } = new URL(request.url);
    const code = searchParams.get('code');

    if (!code) {
      return NextResponse.json({ error: 'Thiếu mã tracking' }, { status: 400 });
    }

    const tracked = await fetchTrackingLookup(code);
    if (tracked) {
      if (tracked.error) {
        return NextResponse.json(
          { error: 'Hệ thống đang khởi động. Vui lòng thử lại sau ít giây.' },
          { status: 503 }
        );
      }
      if (!tracked.found) {
        return NextResponse.json({ error: 'Không tìm thấy dữ liệu cho mã này.' }, { status: 404 });
      }
      return NextResponse.json(jobToTracking(tracked.job));
    }

    // Tra cứu từ Supabase (public)
    const { data, error } = await supabase
      .from('destruction_tracking')
      .select('tracking_code, service_type, status, video_url, certificate_url, created_at, updated_at')
      .eq('tracking_code', code)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return NextResponse.json({ error: 'Không tìm thấy dữ liệu cho mã này.' }, { status: 404 });
      }
      throw error;
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('Lỗi khi tra cứu tracking:', error && error.name ? error.name : 'error');
    return NextResponse.json({ error: 'Lỗi server khi tra cứu.' }, { status: 500 });
  }
}
