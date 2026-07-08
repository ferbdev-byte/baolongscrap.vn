import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';
import { withRoleAuth } from '@/src/lib/auth/admin';

export const GET = withRoleAuth(
  async request => {
    try {
      const supabaseAdmin = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.SUPABASE_SERVICE_ROLE_KEY
      );

      const { searchParams } = new URL(request.url);
      const startDate = searchParams.get('startDate');
      const endDate = searchParams.get('endDate');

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
        const title = 'Cập nhật đơn xin nghỉ';
        const body = `Đơn xin nghỉ của bạn đã bị ${status === 'approved' ? 'phê duyệt' : 'từ chối'}.`;
        // wait, "đã bị phê duyệt" is bad Vietnamese. "đã được phê duyệt" is correct.
        const bodyText = `Đơn xin nghỉ từ ${new Date(data.start_date).toLocaleDateString('vi-VN')} của bạn đã ${status === 'approved' ? 'được phê duyệt' : 'bị từ chối'}.`;

        const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
        await fetch(`${baseUrl}/api/notifications/send`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            target: 'user',
            userId: data.user_id,
            title: title,
            message: bodyText,
            data: { type: 'leave_update' },
          }),
        });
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
