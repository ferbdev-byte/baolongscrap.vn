import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/src/lib/supabase';
import { requireRole } from '@/src/lib/auth/admin';

// Admin cập nhật tracking (trạng thái, video, certificate)
export async function PATCH(request, { params }) {
  try {
    const authResult = await requireRole(['admin', 'employee']);
    if (!authResult.authorized)
      return NextResponse.json({ error: authResult.error }, { status: 403 });

    const { id } = params;
    const body = await request.json();
    const { status, video_url, certificate_url } = body;

    const updateData = {};
    if (status !== undefined) updateData.status = status;
    if (video_url !== undefined) updateData.video_url = video_url;
    if (certificate_url !== undefined) updateData.certificate_url = certificate_url;

    // Luôn cập nhật updated_at
    updateData.updated_at = new Date().toISOString();

    const { data, error } = await supabaseAdmin
      .from('destruction_tracking')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Lỗi cập nhật tracking:', error);
    return NextResponse.json({ error: 'Lỗi server khi cập nhật.' }, { status: 500 });
  }
}

// Admin xóa tracking
export async function DELETE(request, { params }) {
  try {
    const authResult = await requireRole(['admin']);
    if (!authResult.authorized)
      return NextResponse.json({ error: authResult.error }, { status: 403 });

    const { id } = params;

    const { error } = await supabaseAdmin.from('destruction_tracking').delete().eq('id', id);

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Lỗi xóa tracking:', error);
    return NextResponse.json({ error: 'Lỗi server khi xóa.' }, { status: 500 });
  }
}
