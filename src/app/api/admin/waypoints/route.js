import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/src/lib/supabase';
import { requireRole } from '@/src/lib/auth/admin';

export async function GET(request) {
  try {
    // Chỉ admin mới được xem
    const authResult = await requireRole(['admin']);
    if (!authResult.authorized) {
      return NextResponse.json({ error: authResult.error }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');

    let query = supabaseAdmin
      .from('location_waypoints')
      .select('*')
      .order('created_at', { ascending: false });

    if (startDate && endDate) {
      const startIso = `${startDate}T00:00:00+07:00`;
      const endIso = `${endDate}T23:59:59+07:00`;
      query = query.gte('created_at', startIso).lte('created_at', endIso);
    }

    const { data: waypointsData, error: waypointsError } = await query;

    if (waypointsError) {
      throw waypointsError;
    }

    // Fetch users mapping from auth.admin
    const {
      data: { users },
      error: usersError,
    } = await supabaseAdmin.auth.admin.listUsers();

    let enrichedData = waypointsData || [];
    if (!usersError && users) {
      const userMap = users.reduce((acc, user) => {
        acc[user.id] = {
          email: user.email,
          full_name: user.user_metadata?.full_name || user.email?.split('@')[0] || 'Unknown',
        };
        return acc;
      }, {});

      enrichedData = waypointsData.map(wp => ({
        ...wp,
        profiles: userMap[wp.user_id] || { email: 'Unknown', full_name: 'Unknown' },
      }));
    }

    return NextResponse.json(enrichedData);
  } catch (error) {
    console.error('Lỗi khi lấy danh sách waypoints:', error);
    return NextResponse.json({ error: 'Lỗi server.' }, { status: 500 });
  }
}
