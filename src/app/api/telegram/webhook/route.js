import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/src/lib/supabase';
import { updateMessage, answerCallbackQuery } from '@/src/lib/telegram';

export async function POST(request) {
  try {
    // 1. (Tùy chọn) Xác thực Webhook Secret từ Telegram
    const secretToken = request.headers.get('x-telegram-bot-api-secret-token');
    const expectedToken = process.env.TELEGRAM_WEBHOOK_SECRET;

    // Fail closed: without a configured secret anyone could forge Telegram callbacks
    if (!expectedToken || secretToken !== expectedToken) {
      console.warn('❌ Invalid Telegram Webhook Secret Token');
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const payload = await request.json();

    // 2. Xử lý sự kiện bấm nút (Callback Query)
    if (payload.callback_query) {
      const callbackQuery = payload.callback_query;
      const data = callbackQuery.data; // Ví dụ: 'contacted_123' hoặc 'rejected_123'
      const chatId = callbackQuery.message.chat.id;
      const messageId = callbackQuery.message.message_id;
      const adminName = callbackQuery.from.first_name || 'Admin';

      console.log(`🛎️ Received Telegram Callback Query: ${data} from ${adminName}`);

      const [action, contactId] = data.split('_');
      let newStatus = '';
      let statusText = '';

      if (action === 'contacted') {
        newStatus = 'contacted';
        statusText = `✅ <b>Đã liên hệ</b> (bởi ${adminName})`;
      } else if (action === 'rejected') {
        newStatus = 'rejected';
        statusText = `❌ <b>Từ chối / Spam</b> (bởi ${adminName})`;
      }

      if (newStatus && contactId) {
        // 3. Cập nhật trạng thái vào Supabase Database
        const { error: dbError } = await supabaseAdmin
          .from('contacts')
          .update({ status: newStatus })
          .eq('id', contactId);

        if (dbError) {
          console.error('❌ Failed to update contact status in Supabase:', dbError);
          await answerCallbackQuery(callbackQuery.id, '❌ Lỗi hệ thống: Không thể cập nhật DB');
        } else {
          // 4. Bỏ loading trên nút bấm
          await answerCallbackQuery(callbackQuery.id, `Đã cập nhật trạng thái: ${newStatus}`);

          // 5. Cập nhật lại nội dung tin nhắn, gỡ bỏ nút bấm
          const oldText = callbackQuery.message.text || '';
          const newText = `${oldText}\n\n${statusText}`;
          await updateMessage(chatId, messageId, newText);

          console.log(
            `✅ Cập nhật thành công trạng thái ${newStatus} cho Contact ID: ${contactId}`
          );
        }
      } else {
        await answerCallbackQuery(callbackQuery.id, 'Dữ liệu không hợp lệ!');
      }
    }

    // Telegram luôn yêu cầu trả về HTTP 200 OK để biết Webhook đã nhận
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('❌ Telegram Webhook Error:', error);
    // Vẫn trả về 200 để Telegram không retry liên tục
    return NextResponse.json({ ok: true });
  }
}
