import { NextResponse } from 'next/server';

export async function GET() {
  const expoAppUrl = 'exp://u.expo.dev/ff9f485b-3079-4ae0-bc8d-77d9b51b3ec7?channel-name=main';

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Mở App Bảo Long Scrap</title>
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <script>
          setTimeout(() => {
            window.location.href = "${expoAppUrl}";
          }, 500);
        </script>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; text-align: center; padding: 50px 20px; background-color: #f8fafc; }
          .container { max-width: 400px; margin: 0 auto; background: white; padding: 30px; border-radius: 16px; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1); }
          h2 { color: #0f172a; margin-bottom: 10px; }
          p { color: #64748b; margin-bottom: 30px; line-height: 1.5; }
          a { display: block; padding: 16px 30px; background: #16a34a; color: white; text-decoration: none; border-radius: 12px; font-weight: bold; font-size: 18px; transition: background 0.2s; }
          a:active { background: #15803d; }
        </style>
      </head>
      <body>
        <div class="container">
          <h2>Đang mở Expo Go...</h2>
          <p>Nếu ứng dụng không tự động mở sau vài giây, vui lòng bấm nút bên dưới (Yêu cầu đã cài đặt app Expo Go):</p>
          <a href="${expoAppUrl}">Mở App Ngay</a>
        </div>
      </body>
    </html>
  `;

  return new NextResponse(html, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}
