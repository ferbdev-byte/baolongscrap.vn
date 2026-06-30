import { NextResponse } from 'next/server';

export async function GET() {
  // Đường link cố định của Expo App dựa trên Project ID
  // Tham số channel-name=main trỏ về nhánh chính của bản cập nhật EAS
  const expoAppUrl = 'exp://u.expo.dev/ff9f485b-3079-4ae0-bc8d-77d9b51b3ec7?channel-name=main';

  return NextResponse.redirect(expoAppUrl);
}
