import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/src/lib/supabase';
import { requireAdmin } from '@/src/lib/auth/admin';

export async function GET() {
  try {
    const authError = await requireAdmin();
    if (authError) return authError;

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
