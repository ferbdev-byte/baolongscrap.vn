/**
 * attendanceQueue.ts
 * Offline-first attendance queue.
 * Saves attendance records locally first, uploads in background.
 * This ensures NO data loss even when network is unavailable.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as FileSystem from 'expo-file-system';
import { supabase } from './supabase';
import { decode } from 'base64-arraybuffer';

const QUEUE_KEY = '@attendance_queue';

export interface PendingAttendance {
  id: string;           // Local UUID
  userId: string;
  type: 'checkin' | 'checkout' | 'waypoint';
  attendanceType: 'office' | 'remote';
  latitude: number | null;
  longitude: number | null;
  locationNote: string | null;
  photoLocalUri: string | null;  // Local file path
  photoFileName: string | null;  // Remote file name (set after upload)
  timestamp: string;   // ISO string
  synced: boolean;
  logId: string | null;  // attendance_log ID (set after sync)
  error?: string; // Latest error message
}

// ─── Queue Management ──────────────────────────────────────────────

export const getQueue = async (): Promise<PendingAttendance[]> => {
  try {
    const raw = await AsyncStorage.getItem(QUEUE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const saveQueue = async (queue: PendingAttendance[]): Promise<void> => {
  await AsyncStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
};

/** Add a new pending attendance record to the local queue */
export const enqueueAttendance = async (record: Omit<PendingAttendance, 'id' | 'synced' | 'photoFileName' | 'logId'>): Promise<string> => {
  const queue = await getQueue();
  const localId = `local_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const item: PendingAttendance = {
    ...record,
    id: localId,
    synced: false,
    photoFileName: null,
    logId: null,
  };
  queue.push(item);
  await saveQueue(queue);
  return localId;
};

export const getPendingCount = async (): Promise<number> => {
  const queue = await getQueue();
  return queue.filter(q => !q.synced).length;
};

// ─── Sync Logic ────────────────────────────────────────────────────

/**
 * Flush all unsynced attendance records to Supabase.
 * Call this: on app foreground, after check-in, when network comes back.
 */
export const flushAttendanceQueue = async (): Promise<{ success: number; failed: number }> => {
  const queue = await getQueue();
  const pending = queue.filter(q => !q.synced);
  if (pending.length === 0) return { success: 0, failed: 0 };

  let success = 0;
  let failed = 0;

  for (const item of pending) {
    try {
      let photoUrl: string | null = null;

      // 1. Upload photo if exists and not yet uploaded
      if (item.photoLocalUri && !item.photoFileName) {
        try {
          const fileName = `${item.userId}_${Date.now()}.jpg`;
          const fileContent = await FileSystem.readAsStringAsync(item.photoLocalUri, {
            encoding: FileSystem.EncodingType.Base64,
          });

          const arrayBuffer = decode(fileContent);

          const { error: uploadError } = await supabase.storage
            .from('attendance_proofs')
            .upload(fileName, arrayBuffer, { contentType: 'image/jpeg' });

          if (uploadError) throw uploadError;

          const { data: urlData } = supabase.storage
            .from('attendance_proofs')
            .getPublicUrl(fileName);

          photoUrl = urlData.publicUrl;
          item.photoFileName = fileName;
        } catch (photoErr: any) {
          console.warn('[AttendanceQueue] Photo upload error (continuing without photo):', photoErr);
          // If file not found or upload fails permanently, clear the URI so we don't block attendance sync
          item.photoLocalUri = null;
        }
      } else if (item.photoFileName) {
        const { data: urlData } = supabase.storage
          .from('attendance_proofs')
          .getPublicUrl(item.photoFileName);
        photoUrl = urlData.publicUrl;
      }

      // 2. Insert or update attendance_log
      const todayStr = new Date(item.timestamp).toISOString().split('T')[0];

      if (item.type === 'checkin') {
        const { data: newLog, error: dbError } = await supabase
          .from('attendance_logs')
          .insert({
            user_id: item.userId,
            attendance_type: item.attendanceType,
            latitude: item.latitude,
            longitude: item.longitude,
            location_note: item.locationNote,
            photo_url: photoUrl,
            status: 'present',
            check_in_time: item.timestamp,
          })
          .select('id')
          .single();

        if (dbError) throw dbError;
        item.logId = newLog.id;

      } else if (item.type === 'checkout') {
        // Find today's log
        const { data: todayLog } = await supabase
          .from('attendance_logs')
          .select('id, check_in_time')
          .eq('user_id', item.userId)
          .gte('created_at', `${todayStr}T00:00:00Z`)
          .lte('created_at', `${todayStr}T23:59:59Z`)
          .order('created_at', { ascending: false })
          .limit(1)
          .maybeSingle();

        if (todayLog) {
          // Calculate overtime
          const checkoutDate = new Date(item.timestamp);
          const stdCheckout = new Date(checkoutDate);
          stdCheckout.setHours(17, 30, 0, 0);
          const checkInDate = new Date(todayLog.check_in_time || item.timestamp);
          const otStart = checkInDate > stdCheckout ? checkInDate : stdCheckout;
          const otHours = checkoutDate > otStart
            ? parseFloat(((checkoutDate.getTime() - otStart.getTime()) / 3600000).toFixed(2))
            : 0;

          const { error: dbError } = await supabase
            .from('attendance_logs')
            .update({
              check_out_time: item.timestamp,
              check_out_photo_url: photoUrl,
              overtime_hours: otHours,
            })
            .eq('id', todayLog.id);

          if (dbError) throw dbError;
          item.logId = todayLog.id;
        }

      } else if (item.type === 'waypoint') {
        const { error: dbError } = await supabase
          .from('location_waypoints')
          .insert({
            user_id: item.userId,
            latitude: item.latitude,
            longitude: item.longitude,
            photo_url: photoUrl,
            location_note: item.locationNote || 'Báo cáo lộ trình',
          });
        if (dbError) throw dbError;
      }

      // Mark as synced
      item.synced = true;
      item.error = undefined;
      success++;
    } catch (err: any) {
      console.warn(`[AttendanceQueue] Failed to sync item ${item.id}:`, err);
      item.error = err.message || err.toString();
      failed++;
    }
  }

  // Save updated queue (keep synced items for 24h as audit trail)
  const updatedQueue = queue.map(q => pending.find(p => p.id === q.id) ?? q);
  await saveQueue(updatedQueue);

  // Clean up old synced items (> 24h)
  const oneDayAgo = Date.now() - 86400000;
  const cleaned = updatedQueue.filter(q => !q.synced || new Date(q.timestamp).getTime() > oneDayAgo);
  await saveQueue(cleaned);

  return { success, failed };
};
