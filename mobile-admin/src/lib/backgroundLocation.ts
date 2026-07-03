/**
 * backgroundLocation.ts
 * Smart Interval tracking + Offline Queue + Heartbeat + AppState listener.
 * Ensures continuous driver location tracking even when OS kills the task.
 */
import * as TaskManager from 'expo-task-manager';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppState, AppStateStatus } from 'react-native';
import { supabase } from './supabase';
import haversine from 'haversine';

export const LOCATION_TRACKING_TASK = 'BACKGROUND_LOCATION_TASK';

// ─── AsyncStorage Keys ────────────────────────────────────────────
const KEYS = {
  ACTIVE_TRIP: '@active_trip',
  LAST_LOCATION: '@last_location',
  TOTAL_KM: '@total_km',
  OFFLINE_QUEUE: '@location_offline_queue',
  LAST_UPDATE_TIME: '@last_update_time',
};

// ─── Smart Interval thresholds ────────────────────────────────────
const SPEED_THRESHOLD_KMH = 5;         // above this = "moving"
const MOVING_MIN_INTERVAL_MS = 15000;  // 15s when moving
const IDLE_MIN_INTERVAL_MS = 60000;    // 60s when idle

// ─── Shared Task Config ───────────────────────────────────────────
const TRACKING_CONFIG: Location.LocationTaskOptions = {
  accuracy: Location.Accuracy.Balanced,
  timeInterval: 15000,
  distanceInterval: 30,
  showsBackgroundLocationIndicator: true,
  foregroundService: {
    notificationTitle: '🚛 BaoLong Scrap — Đang ghi lộ trình',
    notificationBody: 'Vị trí của bạn đang được cập nhật tự động.',
    notificationColor: '#10b981',
  },
  deferredUpdatesInterval: 90000,
  deferredUpdatesDistance: 100,
};

// ─── Offline Queue ────────────────────────────────────────────────

const queueLocationOffline = async (record: object): Promise<void> => {
  try {
    const raw = await AsyncStorage.getItem(KEYS.OFFLINE_QUEUE);
    const queue: any[] = raw ? JSON.parse(raw) : [];
    queue.push(record);
    await AsyncStorage.setItem(KEYS.OFFLINE_QUEUE, JSON.stringify(queue.slice(-500)));
  } catch (err) {
    console.warn('[Tracking] Queue write error:', err);
  }
};

export const flushOfflineQueue = async (): Promise<void> => {
  try {
    const raw = await AsyncStorage.getItem(KEYS.OFFLINE_QUEUE);
    if (!raw) return;
    const queue: any[] = JSON.parse(raw);
    if (queue.length === 0) return;

    const { error } = await supabase.from('driver_locations').insert(queue);
    if (!error) {
      await AsyncStorage.removeItem(KEYS.OFFLINE_QUEUE);
      console.log(`[Tracking] Flushed ${queue.length} offline location(s).`);
    }
  } catch (err) {
    console.warn('[Tracking] Flush error:', err);
  }
};

// ─── Start / Stop Tracking (exported helpers) ─────────────────────

export const startSmartTracking = async (): Promise<boolean> => {
  try {
    const fg = await Location.requestForegroundPermissionsAsync();
    if (fg.status !== 'granted') {
      console.warn('[Tracking] Foreground permission denied.');
      return false;
    }

    const { status } = await Location.requestBackgroundPermissionsAsync();
    if (status !== 'granted') {
      console.warn('[Tracking] Background permission denied.');
      return false;
    }
    const running = await Location.hasStartedLocationUpdatesAsync(LOCATION_TRACKING_TASK).catch(() => false);
    if (!running) {
      await Location.startLocationUpdatesAsync(LOCATION_TRACKING_TASK, TRACKING_CONFIG);
      console.log('[Tracking] Started.');
    }
    return true;
  } catch (err) {
    console.error('[Tracking] Start error:', err);
    return false;
  }
};

export const stopSmartTracking = async (): Promise<void> => {
  try {
    const running = await Location.hasStartedLocationUpdatesAsync(LOCATION_TRACKING_TASK).catch(() => false);
    if (running) {
      await Location.stopLocationUpdatesAsync(LOCATION_TRACKING_TASK);
      console.log('[Tracking] Stopped.');
    }
  } catch (err) {
    console.warn('[Tracking] Stop error:', err);
  }
};

// ─── Heartbeat (checks every 5 min, restarts if task died) ───────

let heartbeatTimer: ReturnType<typeof setInterval> | null = null;

export const startHeartbeat = (): void => {
  if (heartbeatTimer) return;
  heartbeatTimer = setInterval(async () => {
    const tripStr = await AsyncStorage.getItem(KEYS.ACTIVE_TRIP).catch(() => null);
    if (!tripStr) { stopHeartbeat(); return; }

    const running = await Location.hasStartedLocationUpdatesAsync(LOCATION_TRACKING_TASK).catch(() => false);
    if (!running) {
      console.warn('[Heartbeat] Task dead — restarting...');
      await startSmartTracking();
    }
  }, 5 * 60 * 1000);
  console.log('[Heartbeat] Started.');
};

export const stopHeartbeat = (): void => {
  if (heartbeatTimer) { clearInterval(heartbeatTimer); heartbeatTimer = null; }
  console.log('[Heartbeat] Stopped.');
};

// ─── AppState listener (flush + restart on foreground) ───────────

let _appStateListener: any = null;

export const setupAppStateListener = (): void => {
  if (_appStateListener) return;
  _appStateListener = AppState.addEventListener('change', async (state: AppStateStatus) => {
    if (state !== 'active') return;
    await flushOfflineQueue();
    const tripStr = await AsyncStorage.getItem(KEYS.ACTIVE_TRIP).catch(() => null);
    if (tripStr) {
      const running = await Location.hasStartedLocationUpdatesAsync(LOCATION_TRACKING_TASK).catch(() => false);
      if (!running) {
        console.warn('[AppState] Tracking dead on foreground — restarting...');
        await startSmartTracking();
      }
    }
  });
};

export const teardownAppStateListener = (): void => {
  _appStateListener?.remove();
  _appStateListener = null;
};

// ─── Background Task Definition ───────────────────────────────────

TaskManager.defineTask(LOCATION_TRACKING_TASK, async ({ data, error }) => {
  if (error) { console.error('[Tracking] Task error:', error); return; }
  if (!data) return;

  const { locations } = data as { locations: Location.LocationObject[] };
  if (!locations?.length) return;

  const { latitude, longitude, speed, accuracy } = locations[0].coords;

  try {
    // 1. Guard — no active trip → stop task
    const tripStr = await AsyncStorage.getItem(KEYS.ACTIVE_TRIP);
    if (!tripStr) {
      const running = await Location.hasStartedLocationUpdatesAsync(LOCATION_TRACKING_TASK).catch(() => false);
      if (running) await Location.stopLocationUpdatesAsync(LOCATION_TRACKING_TASK);
      return;
    }
    const { id: tripId } = JSON.parse(tripStr);

    // 2. Smart throttle
    const speedKmh = (speed ?? 0) * 3.6;
    const isMoving = speedKmh > SPEED_THRESHOLD_KMH;
    const minInterval = isMoving ? MOVING_MIN_INTERVAL_MS : IDLE_MIN_INTERVAL_MS;

    const lastStr = await AsyncStorage.getItem(KEYS.LAST_UPDATE_TIME);
    const now = Date.now();
    if (now - (lastStr ? parseInt(lastStr) : 0) < minInterval) return;
    await AsyncStorage.setItem(KEYS.LAST_UPDATE_TIME, now.toString());

    // 3. Build record
    const record = {
      trip_id: tripId,
      latitude,
      longitude,
      speed_kmh: Math.round(speedKmh * 10) / 10,
      accuracy_m: accuracy ? Math.round(accuracy) : null,
      is_moving: isMoving,
      recorded_at: new Date().toISOString(),
    };

    // 4. Push to Supabase or queue offline
    try {
      await flushOfflineQueue();
      const { error: insertErr } = await supabase.from('driver_locations').insert(record);
      if (insertErr) await queueLocationOffline(record);
    } catch {
      await queueLocationOffline(record);
    }

    // 5. KM accumulation
    const lastLocStr = await AsyncStorage.getItem(KEYS.LAST_LOCATION);
    if (lastLocStr) {
      const lastLoc = JSON.parse(lastLocStr);
      const distKm = haversine(
        { latitude: lastLoc.latitude, longitude: lastLoc.longitude },
        { latitude, longitude },
        { unit: 'meter' }
      ) / 1000;

      if (distKm > 0.05) {
        const curKm = parseFloat((await AsyncStorage.getItem(KEYS.TOTAL_KM)) ?? '0');
        const newKm = parseFloat((curKm + distKm).toFixed(3));
        await AsyncStorage.setItem(KEYS.TOTAL_KM, newKm.toString());
        await AsyncStorage.setItem(KEYS.LAST_LOCATION, JSON.stringify({ latitude, longitude }));
        supabase.from('trips').update({ total_km: newKm }).eq('id', tripId).then(({ error: e }) => {
          if (e) console.warn('[Tracking] km update error:', e.message);
        });
      }
    } else {
      await AsyncStorage.setItem(KEYS.LAST_LOCATION, JSON.stringify({ latitude, longitude }));
    }

  } catch (err) {
    console.error('[Tracking] Unexpected error:', err);
  }
});
