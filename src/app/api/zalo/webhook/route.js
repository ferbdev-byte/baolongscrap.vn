import { NextResponse } from 'next/server';
import { isValidZaloSignature } from '@/src/lib/zaloSignature';

// Webhook URL registered in the Zalo Mini App console (Open APIs).
// Events: https://docs.zaloplatforms.com/docs/MA/openApis/open/webhook/eventRevokeAndRemoveUserData
export async function POST(request) {
  const data = await request.json().catch(() => null);
  if (!data) return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });

  const apiKey = process.env.ZALO_MINIAPP_API_KEY;
  if (!apiKey) {
    console.error('ZALO_MINIAPP_API_KEY is not set');
    return NextResponse.json({ error: 'Webhook not configured' }, { status: 503 });
  }
  if (!isValidZaloSignature(data, request.headers.get('x-zevent-signature'), apiKey)) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  // The Mini App never reads Zalo user info, so nothing is stored per Zalo userId to delete.
  // Quote requests sent from the app live in `contacts`, keyed by the email the user typed;
  // erasing those is handled on request via info@baolongscrap.vn (see /chinh-sach-bao-mat).
  console.log('Zalo webhook event:', data.event, data.userId || '');
  return NextResponse.json({ success: true });
}
