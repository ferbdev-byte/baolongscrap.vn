/**
 * Thư viện tương tác với Telegram API
 */

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const CHAT_ID = process.env.TELEGRAM_CHAT_ID;
const TELEGRAM_API_URL = `https://api.telegram.org/bot${BOT_TOKEN}`;

/**
 * Gửi thông báo khi có người liên hệ mới
 * @param {Object} contactData
 * @param {string|number} contactId ID của record trong Supabase
 */
export async function sendContactNotification(contactData, contactId) {
  if (!BOT_TOKEN || !CHAT_ID) {
    console.warn('Telegram Bot Token or Chat ID is missing. Notification skipped.');
    return null;
  }

  const { name, phone, email, service, message, ip_address } = contactData;

  // Escape HTML characters in user input to prevent parsing errors
  const escapeHtml = text => {
    if (!text) return '';
    return text.toString().replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  };

  const text = `🚨 <b>CÓ KHÁCH HÀNG MỚI</b> 🚨

👤 <b>Họ tên:</b> ${escapeHtml(name)}
📱 <b>Số điện thoại:</b> ${escapeHtml(phone) || 'Không cung cấp'}
📧 <b>Email:</b> ${escapeHtml(email)}
🏷️ <b>Dịch vụ:</b> ${escapeHtml(service) || 'Tư vấn chung'}
💬 <b>Nội dung:</b> 
<i>${escapeHtml(message)}</i>

🌐 <b>IP:</b> ${ip_address || 'Unknown'}
`;

  const payload = {
    chat_id: CHAT_ID,
    text: text,
    parse_mode: 'HTML',
    reply_markup: {
      inline_keyboard: [
        [
          { text: '✅ Đã liên hệ', callback_data: `contacted_${contactId}` },
          { text: '❌ Từ chối / Spam', callback_data: `rejected_${contactId}` },
        ],
      ],
    },
  };

  try {
    const response = await fetch(`${TELEGRAM_API_URL}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Failed to send Telegram message:', errorData);
    }

    return await response.json();
  } catch (error) {
    console.error('Telegram notification error:', error);
    return null;
  }
}

/**
 * Cập nhật nội dung tin nhắn để gỡ bỏ nút bấm (Inline Keyboard) sau khi đã xử lý
 */
export async function updateMessage(chatId, messageId, newText) {
  if (!BOT_TOKEN) return;

  const payload = {
    chat_id: chatId,
    message_id: messageId,
    text: newText,
    parse_mode: 'HTML',
    reply_markup: { inline_keyboard: [] }, // Xóa nút bấm
  };

  try {
    await fetch(`${TELEGRAM_API_URL}/editMessageText`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    console.error('Failed to update Telegram message:', error);
  }
}

/**
 * Trả lời Callback Query để Telegram ngừng trạng thái "Loading" trên nút bấm
 */
export async function answerCallbackQuery(callbackQueryId, text = '') {
  if (!BOT_TOKEN) return;

  try {
    await fetch(`${TELEGRAM_API_URL}/answerCallbackQuery`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        callback_query_id: callbackQueryId,
        text: text,
      }),
    });
  } catch (error) {
    console.error('Failed to answer callback query:', error);
  }
}
