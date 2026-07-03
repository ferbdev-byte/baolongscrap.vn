import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/src/lib/supabase';
import { requireRole } from '@/src/lib/auth/admin';

export async function GET(request) {
  try {
    // Chỉ admin mới được xem toàn bộ chấm công
    const authResult = await requireRole(['admin']);
    if (!authResult.authorized) {
      return NextResponse.json({ error: authResult.error }, { status: 403 });
    }

    // Lấy query params (nếu có lọc theo ngày bắt đầu và kết thúc)
    const { searchParams } = new URL(request.url);
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');

    let query = supabaseAdmin
      .from('attendance_logs')
      .select('*')
      .order('check_in_time', { ascending: false });

    if (startDate && endDate) {
      // Đảm bảo lọc đúng theo giờ Việt Nam (GMT+7) thay vì UTC của server
      const startIso = `${startDate}T00:00:00+07:00`;
      const endIso = `${endDate}T23:59:59+07:00`;

      query = query.gte('check_in_time', startIso).lte('check_in_time', endIso);
    }

    const { data: logsData, error: logsError } = await query;

    if (logsError) {
      throw logsError;
    }

    // Fetch users mapping from auth.admin
    const {
      data: { users },
      error: usersError,
    } = await supabaseAdmin.auth.admin.listUsers();

    let enrichedData = logsData || [];
    if (!usersError && users) {
      const userMap = users.reduce((acc, user) => {
        acc[user.id] = {
          email: user.email,
          full_name: user.user_metadata?.full_name || user.email?.split('@')[0] || 'Unknown',
        };
        return acc;
      }, {});

      enrichedData = logsData.map(log => ({
        ...log,
        profiles: userMap[log.user_id] || { email: 'Unknown', full_name: 'Unknown' },
      }));
    }

    return NextResponse.json(enrichedData);
  } catch (error) {
    console.error('Lỗi khi lấy danh sách chấm công:', error);
    return NextResponse.json({ error: 'Lỗi server.' }, { status: 500 });
  }
}
