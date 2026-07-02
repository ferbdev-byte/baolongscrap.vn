import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/src/lib/supabase';
import { withRoleAuth } from '@/src/lib/auth/admin';

// GET all contacts
export const GET = withRoleAuth(
  async request => {
    try {
      const { data, error } = await supabaseAdmin
        .from('contacts')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching contacts:', error);
        return NextResponse.json({ error: 'Failed to fetch contacts' }, { status: 500 });
      }

      return NextResponse.json({ data }, { status: 200 });
    } catch (error) {
      console.error('Error:', error);
      return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
  },
  ['admin', 'employee']
);

// PUT - Update contact status or tracking code
export const PUT = withRoleAuth(async request => {
  try {
    const body = await request.json();
    const { id, status, tracking_code } = body;

    if (!id) {
      return NextResponse.json({ error: 'Missing contact ID' }, { status: 400 });
    }

    const updates = {};
    if (status !== undefined) updates.status = status;
    if (tracking_code !== undefined) updates.tracking_code = tracking_code;

    const { data, error } = await supabaseAdmin
      .from('contacts')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error updating contact:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // Nếu gán tracking_code thành công, tự động tạo 1 bản ghi bên bảng destruction_tracking
    if (tracking_code) {
      const { error: trackErr } = await supabaseAdmin.from('destruction_tracking').insert({
        tracking_code: tracking_code,
        client_name: data.name,
        service_type: data.service || 'Thu mua phế liệu',
        status: 'received', // Mặc định là received (Tiếp nhận Yêu cầu)
      });

      if (trackErr) {
        console.error('Lỗi khi tạo bản ghi tracking:', trackErr);
        // Không block return 200 của contact vì update contact đã thành công
      }
    }

    return NextResponse.json({ success: true, data }, { status: 200 });
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
});

// DELETE all contacts or specific IDs
export const DELETE = withRoleAuth(async request => {
  try {
    const body = await request.json();
    const { ids } = body || {};

    let query = supabaseAdmin.from('contacts').delete();

    if (ids && ids.length > 0) {
      // Delete specific IDs
      query = query.in('id', ids);
    } else {
      // Delete all - use a condition that's always true
      query = query.gte('id', 0);
    }

    const { error } = await query;

    if (error) {
      console.error('Error deleting contacts:', error);
      return NextResponse.json(
        { error: error.message || 'Failed to delete contacts' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, message: 'Contacts deleted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 });
  }
});
