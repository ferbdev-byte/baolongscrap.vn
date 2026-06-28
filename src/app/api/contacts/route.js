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
