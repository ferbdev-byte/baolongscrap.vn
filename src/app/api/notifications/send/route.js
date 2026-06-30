import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY
    );

    const body = await request.json();
    const { target, userId, title, message, data } = body;
    // target can be 'admins' or 'user'
    
    let tokens = [];

    if (target === 'user' && userId) {
      // Fetch token for specific user
      const { data: devices } = await supabaseAdmin
        .from('admin_devices')
        .select('push_token')
        .eq('user_id', userId);
        
      if (devices) {
        tokens = devices.map(d => d.push_token).filter(Boolean);
      }
    } else if (target === 'admins') {
      // Fetch tokens for all admins
      // 1. Get admin user IDs
      const { data: roles } = await supabaseAdmin
        .from('user_roles')
        .select('user_id')
        .eq('role', 'admin');
        
      const adminIds = roles ? roles.map(r => r.user_id) : [];
      // Hardcode master admins if needed
      if (!adminIds.includes('199b2473-1d81-4721-8696-8c9cb48cae4e')) adminIds.push('199b2473-1d81-4721-8696-8c9cb48cae4e');
      if (!adminIds.includes('3b94d735-6570-4608-921b-54937ec151be')) adminIds.push('3b94d735-6570-4608-921b-54937ec151be');
      
      const { data: devices } = await supabaseAdmin
        .from('admin_devices')
        .select('push_token')
        .in('user_id', adminIds);
        
      if (devices) {
        tokens = devices.map(d => d.push_token).filter(Boolean);
      }
    }

    if (tokens.length === 0) {
      return NextResponse.json({ success: true, message: 'No devices found' });
    }

    // Prepare Expo push messages
    const messages = tokens.map(pushToken => ({
      to: pushToken,
      sound: 'default',
      title: title,
      body: message,
      data: data || {},
    }));

    // Send notifications to Expo API
    const response = await fetch('https://exp.host/--/api/v2/push/send', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Accept-encoding': 'gzip, deflate',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(messages),
    });

    const ticket = await response.json();

    return NextResponse.json({ success: true, ticket });
  } catch (error) {
    console.error('Push notification error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
