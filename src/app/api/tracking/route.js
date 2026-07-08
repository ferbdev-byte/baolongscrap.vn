import { NextResponse } from 'next/server';
import { supabase, supabaseAdmin } from '@/src/lib/supabase';
import { requireRole } from '@/src/lib/auth/admin';
import { checkRateLimit } from '@/src/lib/rateLimit';

// Khách hàng tra cứu bằng tracking_code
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

    // Tra cứu từ Supabase (public)
    const { data, error } = await supabase
      .from('destruction_tracking')
      .select(
        'tracking_code, client_name, service_type, status, video_url, certificate_url, created_at, updated_at'
      )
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
    console.error('Lỗi khi tra cứu tracking:', error);
    return NextResponse.json({ error: 'Lỗi server khi tra cứu.' }, { status: 500 });
  }
}

// Admin tạo mã tracking mới
export async function POST(request) {
  try {
    // Admin hoặc Employee mới được tạo
    const authResult = await requireRole(['admin', 'employee']);
    if (!authResult.authorized)
      return NextResponse.json({ error: authResult.error }, { status: 403 });

    const body = await request.json();
    const { tracking_code, client_name, service_type } = body;

    if (!tracking_code || !client_name || !service_type) {
      return NextResponse.json({ error: 'Thiếu thông tin bắt buộc' }, { status: 400 });
    }

    const { data, error } = await supabaseAdmin
      .from('destruction_tracking')
      .insert([
        {
          tracking_code,
          client_name,
          service_type,
          status: 'received',
        },
      ])
      .select()
      .single();

    if (error) {
      if (error.code === '23505') {
        return NextResponse.json({ error: 'Mã tracking này đã tồn tại.' }, { status: 409 });
      }
      throw error;
    }

    return NextResponse.json({ success: true, data }, { status: 201 });
  } catch (error) {
    console.error('Lỗi tạo tracking:', error);
    return NextResponse.json({ error: 'Lỗi server khi tạo mã.' }, { status: 500 });
  }
}
