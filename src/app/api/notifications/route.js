import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/src/lib/supabase';
import { requireRole } from '@/src/lib/auth/admin';

export async function GET() {
  try {
    const authResult = await requireRole(['admin', 'employee']);
    if (!authResult.authorized)
      return NextResponse.json({ error: authResult.error }, { status: 403 });

    const { data, error } = await supabaseAdmin
      .from('admin_notifications')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50);

    if (error) throw error;

    return NextResponse.json(data);
  } catch (error) {
    console.error('Lỗi khi lấy thông báo:', error);
    return NextResponse.json({ error: 'Lỗi server.' }, { status: 500 });
  }
}

export async function PATCH(request) {
  try {
    const authResult = await requireRole(['admin', 'employee']);
    if (!authResult.authorized)
      return NextResponse.json({ error: authResult.error }, { status: 403 });

    const body = await request.json();
    const { id } = body;

    if (!id) {
      return NextResponse.json({ error: 'Thiếu ID thông báo' }, { status: 400 });
    }

    const { error } = await supabaseAdmin
      .from('admin_notifications')
      .update({ is_read: true })
      .eq('id', id);

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Lỗi khi cập nhật thông báo:', error);
    return NextResponse.json({ error: 'Lỗi server.' }, { status: 500 });
  }
}
