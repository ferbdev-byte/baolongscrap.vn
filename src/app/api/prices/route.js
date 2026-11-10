import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

import { checkRateLimit } from '@/src/lib/rateLimit';
import { fetchTrackingContent } from '@/src/lib/trackingContent';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function GET(request) {
  try {
    // Áp dụng Rate Limiting (Tối đa 60 requests / phút / IP)
    const rateLimitResponse = checkRateLimit(request, 'prices_view', 60, 60000);
    if (rateLimitResponse) return rateLimitResponse;

    // Tracking is the system of record for the list; Supabase stays the fallback while the two run side by side.
    // It sends only the non-sensitive columns already (never the prices).
    const tracked = await fetchTrackingContent();
    if (tracked && tracked.prices.length > 0) {
      return NextResponse.json(tracked.prices.map(price => ({ ...price, is_active: true })));
    }

    // Chỉ lấy những cột không nhạy cảm (category, material, trend)
    // KHÔNG LẤY price_min, price_max để bảo mật giá nội bộ
    const { data, error } = await supabase
      .from('scrap_prices')
      .select('id, category, material, trend, unit, is_active')
      .eq('is_active', true)
      .order('category', { ascending: true })
      .order('material', { ascending: true });

    if (error) {
      console.error('Error fetching public prices:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('Server error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
