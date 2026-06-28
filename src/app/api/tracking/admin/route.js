import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/src/lib/supabase';
import { requireRole } from '@/src/lib/auth/admin';

export async function GET() {
  try {
    const authResult = await requireRole(['admin', 'employee']);
    if (!authResult.authorized)
      return NextResponse.json({ error: authResult.error }, { status: 403 });

    const { data, error } = await supabaseAdmin
      .from('destruction_tracking')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    return NextResponse.json(data);
  } catch (error) {
    console.error('Lỗi khi lấy danh sách tracking:', error);
    return NextResponse.json({ error: 'Lỗi server.' }, { status: 500 });
  }
}
