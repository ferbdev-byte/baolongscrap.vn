import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { withRoleAuth } from '@/src/lib/auth/admin';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

const supabase = createClient(supabaseUrl, supabaseServiceKey);

export const GET = withRoleAuth(
  async request => {
    try {
      const { data, error } = await supabase
        .from('scrap_prices')
        .select('*')
        .order('category', { ascending: true })
        .order('material', { ascending: true });

      if (error) {
        console.error('Error fetching prices:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
      }

      return NextResponse.json(data);
    } catch (error) {
      console.error('Server error:', error);
      return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
  },
  ['admin', 'super_admin']
);

export const POST = withRoleAuth(
  async request => {
    try {
      const body = await request.json();
      const { category, material, price_min, price_max, unit, trend, is_active } = body;

      if (!category || !material || price_min === undefined || price_max === undefined) {
        return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
      }

      const { data, error } = await supabase
        .from('scrap_prices')
        .insert([
          {
            category,
            material,
            price_min,
            price_max,
            unit: unit || 'vnđ/kg',
            trend: trend || 'stable',
            is_active: is_active !== undefined ? is_active : true,
          },
        ])
        .select()
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }

      return NextResponse.json(data);
    } catch (error) {
      return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
  },
  ['admin', 'super_admin']
);

export const PUT = withRoleAuth(
  async request => {
    try {
      const body = await request.json();
      const { id, category, material, price_min, price_max, unit, trend, is_active } = body;

      if (!id) {
        return NextResponse.json({ error: 'Missing price ID' }, { status: 400 });
      }

      const { data, error } = await supabase
        .from('scrap_prices')
        .update({
          category,
          material,
          price_min,
          price_max,
          unit,
          trend,
          is_active,
        })
        .eq('id', id)
        .select()
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }

      return NextResponse.json(data);
    } catch (error) {
      return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
  },
  ['admin', 'super_admin']
);

export const DELETE = withRoleAuth(
  async request => {
    try {
      const { searchParams } = new URL(request.url);
      const id = searchParams.get('id');

      if (!id) {
        return NextResponse.json({ error: 'Missing price ID' }, { status: 400 });
      }

      const { error } = await supabase.from('scrap_prices').delete().eq('id', id);

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }

      return NextResponse.json({ success: true });
    } catch (error) {
      return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
  },
  ['admin', 'super_admin']
);
