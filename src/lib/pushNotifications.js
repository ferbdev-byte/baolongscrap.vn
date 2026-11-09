import { supabaseAdmin } from './supabase';

const isExpoToken = token =>
  typeof token === 'string' &&
  (token.startsWith('ExponentPushToken[') || token.startsWith('ExpoPushToken['));

/** Sends one notification to the given Expo push tokens (deduplicated, chunked by 100). */
export async function sendPushToTokens(rawTokens, title, body, data = {}) {
  const tokens = [...new Set(rawTokens)].filter(isExpoToken);
  if (tokens.length === 0) return false;

  const messages = tokens.map(token => ({ to: token, sound: 'default', title, body, data }));

  // Expo giới hạn 100 messages/request
  for (let i = 0; i < messages.length; i += 100) {
    const response = await fetch('https://exp.host/--/api/v2/push/send', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Accept-encoding': 'gzip, deflate',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(messages.slice(i, i + 100)),
    });

    if (!response.ok) {
      console.error('Error sending push notifications chunk:', await response.text());
    }
  }
  return true;
}

export async function sendExpoPushNotifications(title, body, data = {}) {
  try {
    // Lấy tất cả push token từ admin_devices
    const { data: devices, error } = await supabaseAdmin.from('admin_devices').select('push_token');

    if (error) {
      console.error('Error fetching admin devices:', error);
      return false;
    }

    return await sendPushToTokens((devices || []).map(d => d.push_token), title, body, data);
  } catch (error) {
    console.error('Exception in sendExpoPushNotifications:', error);
    return false;
  }
}

/** Notifies every registered device of one user. */
export async function sendPushToUser(userId, title, body, data = {}) {
  try {
    const { data: devices, error } = await supabaseAdmin
      .from('admin_devices')
      .select('push_token')
      .eq('user_id', userId);

    if (error) {
      console.error('Error fetching user devices:', error);
      return false;
    }

    return await sendPushToTokens((devices || []).map(d => d.push_token), title, body, data);
  } catch (error) {
    console.error('Exception in sendPushToUser:', error);
    return false;
  }
}
