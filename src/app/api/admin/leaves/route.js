import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';
import { withRoleAuth } from '@/src/lib/auth/admin';
import { sendPushToUser } from '@/src/lib/pushNotifications';

export const GET = withRoleAuth(
  async request => {
    try {
      const supabaseAdmin = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.SUPABASE_SERVICE_ROLE_KEY
      );

      const { searchParams } = new URL(request.url);
      // Dates go into a PostgREST .or() string, so only accept plain YYYY-MM-DD
      const isoDate = value => (/^\d{4}-\d{2}-\d{2}$/.test(value || '') ? value : null);
      const startDate = isoDate(searchParams.get('startDate'));
      const endDate = isoDate(searchParams.get('endDate'));

      let query = supabaseAdmin
        .from('leave_requests')
        .select('*')
        .order('created_at', { ascending: false });

      if (startDate && endDate) {
        query = query.or(
          `status.eq.pending,and(start_date.lte.${endDate},end_date.gte.${startDate}),and(created_at.gte.${startDate},created_at.lte.${endDate}T23:59:59.999Z)`
        );
      } else {
        if (startDate) query = query.gte('start_date', startDate);
        if (endDate) query = query.lte('end_date', endDate);
      }

      const { data: leavesData, error: leavesError } = await query;

      if (leavesError) {
        if (leavesError.code === '42P01') {
          return NextResponse.json({ success: true, data: [] });
        }
        throw leavesError;
      }

      const {
        data: { users },
        error: authError,
      } = await supabaseAdmin.auth.admin.listUsers();
      if (authError) throw authError;

      const userMap = {};
      users.forEach(u => {
        userMap[u.id] = {
          name: u.user_metadata?.full_name || u.email?.split('@')[0] || 'Unknown',
          email: u.email,
        };
      });

      const enrichedLeaves = leavesData.map(log => ({
        ...log,
        user_name: userMap[log.user_id]?.name || 'Unknown',
        user_email: userMap[log.user_id]?.email || 'Unknown',
      }));

      return NextResponse.json({ success: true, data: enrichedLeaves });
    } catch (error) {
      console.error('Leaves fetch error:', error);
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
  },
  ['admin', 'super_admin']
);

export const POST = withRoleAuth(
  async request => {
    try {
      const supabaseAdmin = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.SUPABASE_SERVICE_ROLE_KEY
      );

      const body = await request.json();
      const { id, status } = body;

      if (!id || !status) {
        return NextResponse.json(
          { success: false, error: 'Missing id or status' },
          { status: 400 }
        );
      }

      const { data, error } = await supabaseAdmin
        .from('leave_requests')
        .update({ status })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;

      // Send push notification to the employee
      try {
        const bodyText = `Đơn xin nghỉ từ ${new Date(data.start_date).toLocaleDateString('vi-VN')} của bạn đã ${status === 'approved' ? 'được phê duyệt' : 'bị từ chối'}.`;
        await sendPushToUser(data.user_id, 'Cập nhật đơn xin nghỉ', bodyText, { type: 'leave_update' });
      } catch (pushErr) {
        console.error('Failed to send push notification:', pushErr);
      }

      return NextResponse.json({ success: true, data });
    } catch (error) {
      console.error('Leaves update error:', error);
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
  },
  ['admin', 'super_admin']
);
