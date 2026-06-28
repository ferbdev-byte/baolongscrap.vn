import { supabaseAdmin } from './supabase';

export async function sendExpoPushNotifications(title, body, data = {}) {
  try {
    // Lấy tất cả push token từ admin_devices
    const { data: devices, error } = await supabaseAdmin.from('admin_devices').select('push_token');

    if (error) {
      console.error('Error fetching admin devices:', error);
      return false;
    }

    if (!devices || devices.length === 0) {
      return false; // Không có thiết bị nào để gửi
    }

    // Lọc ra các token hợp lệ và deduplicate
    const tokens = [...new Set(devices.map(d => d.push_token))].filter(
      token => token.startsWith('ExponentPushToken[') || token.startsWith('ExpoPushToken[')
    );

    if (tokens.length === 0) return false;

    // Chuẩn bị payload gửi lên Expo API
    const messages = tokens.map(token => ({
      to: token,
      sound: 'default',
      title,
      body,
      data,
    }));

    // Chia thành từng chunks nếu số lượng lớn (Expo giới hạn 100 messages/request)
    const chunks = [];
    const chunkSize = 100;
    for (let i = 0; i < messages.length; i += chunkSize) {
      chunks.push(messages.slice(i, i + chunkSize));
    }

    // Gửi từng chunk
    for (const chunk of chunks) {
      const response = await fetch('https://exp.host/--/api/v2/push/send', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Accept-encoding': 'gzip, deflate',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(chunk),
      });

      if (!response.ok) {
        console.error('Error sending push notifications chunk:', await response.text());
      }
    }

    return true;
  } catch (error) {
    console.error('Exception in sendExpoPushNotifications:', error);
    return false;
  }
}
