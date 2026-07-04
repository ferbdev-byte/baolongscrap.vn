/**
 * camera-attendance.tsx
 * Camera screen for check-in, check-out, and waypoint reporting.
 * Implements Offline-First pattern: saves locally first, uploads in background.
 */
import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, TouchableOpacity, ActivityIndicator, StyleSheet, Alert,
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as Location from 'expo-location';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { supabase } from '@/src/lib/supabase';
import { useAuth } from '@/src/providers/AuthProvider';
import { Camera as CameraIcon, X, CheckCircle2, Navigation } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  flushOfflineQueue,
  startSmartTracking, stopSmartTracking,
  startHeartbeat, stopHeartbeat,
  setupAppStateListener, teardownAppStateListener,
} from '@/src/lib/backgroundLocation';
import { enqueueAttendance, flushAttendanceQueue } from '@/src/lib/attendanceQueue';

// AsyncStorage keys (must match backgroundLocation.ts)
const STORAGE_KEYS = {
  ACTIVE_TRIP: '@active_trip',
  LAST_LOCATION: '@last_location',
  TOTAL_KM: '@total_km',
  OFFLINE_QUEUE: '@location_offline_queue',
  LAST_UPDATE_TIME: '@last_update_time',
};

export default function CameraAttendanceScreen() {
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();
  const [locationPermission, requestLocationPermission] = Location.useForegroundPermissions();
  const [loading, setLoading] = useState(false);
  const [statusText, setStatusText] = useState('Sẵn sàng chụp...');
  const [done, setDone] = useState(false);

  const cameraRef = useRef<any>(null);
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user, userRole } = useAuth();

  // Params from attendance.tsx (with geofence context)
  const { type, attendance_type, location_label, userRole: searchParamsRole } = useLocalSearchParams<{
    type: 'checkin' | 'checkout' | 'waypoint';
    attendance_type?: 'office' | 'remote';
    location_label?: string;
    userRole?: string;
  }>();

  useEffect(() => {
    (async () => {
      if (!cameraPermission?.granted) await requestCameraPermission();
      if (!locationPermission?.granted) await requestLocationPermission();
    })();
  }, []);

  // ─── Permission guards ──────────────────────────────────────────
  if (!cameraPermission || !locationPermission) {
    return <View className="flex-1 bg-black" />;
  }

  if (!cameraPermission.granted || !locationPermission.granted) {
    return (
      <View className="flex-1 bg-black items-center justify-center p-6">
        <Text className="text-white text-center text-lg mb-6">
          App cần quyền Camera và Vị trí để chấm công.
        </Text>
        <TouchableOpacity
          className="bg-emerald-500 py-4 px-8 rounded-full"
          onPress={async () => {
            await requestCameraPermission();
            await requestLocationPermission();
          }}
        >
          <Text className="text-white font-bold text-lg">Cấp quyền</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // ─── Capture Handler (Offline-First) ───────────────────────────
  const handleCapture = async () => {
    if (!cameraRef.current || done) return;

    try {
      setLoading(true);
      setStatusText('Đang chụp ảnh...');

      // STEP 1: Take photo (save to local file, no base64 needed)
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.4,
        base64: false,
        skipProcessing: true,
      });

      setStatusText('Đang lấy vị trí GPS...');

      // STEP 2: Get GPS coords (Use cached location first to prevent 30s delay)
      let location = await Location.getLastKnownPositionAsync({
        maxAge: 30000, // Accept up to 30 seconds old
      });
      
      if (!location) {
        location = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });
      }
      const { latitude, longitude } = location.coords;

      const userId = user?.id;
      if (!userId) throw new Error('Không tìm thấy thông tin người dùng');

      const attendanceTypeVal = (attendance_type as 'office' | 'remote') ?? 'remote';

      // STEP 3: Save to LOCAL queue FIRST (offline-first — no data loss)
      setStatusText('Đang lưu cục bộ...');
      await enqueueAttendance({
        userId,
        type: type as 'checkin' | 'checkout' | 'waypoint',
        attendanceType: attendanceTypeVal,
        latitude,
        longitude,
        locationNote: type === 'waypoint' ? 'Báo cáo lộ trình / Tới công trình' : (location_label ?? null),
        photoLocalUri: photo.uri,
        timestamp: new Date().toISOString(),
      });

      // STEP 4: Show SUCCESS immediately (don't wait for network)
      setDone(true);
      setStatusText('✅ Đã lưu! Đang tải lên...');

      // STEP 5: Driver-specific trip management
      // Get the freshest role directly from DB to prevent any caching issues
      let activeRole = searchParamsRole || userRole;
      try {
        const { data: roleData } = await supabase.from('user_roles').select('role').eq('user_id', userId).single();
        if (roleData) activeRole = roleData.role;
      } catch(e) {}
      
      const isDriverRole = activeRole?.toLowerCase() === 'driver' || activeRole?.toLowerCase() === 'tài xế';
      
      if ((type === 'checkin' || type === 'waypoint') && isDriverRole) {
        const activeTripStr = await AsyncStorage.getItem(STORAGE_KEYS.ACTIVE_TRIP);
        
        if (!activeTripStr) {
          const { data: tripData, error: tripError } = await supabase
            .from('trips')
            .insert({ driver_id: userId, status: 'in_progress' })
            .select()
            .single();

          if (tripError) {
             console.error('[Camera] Trip insert error:', tripError);
             Alert.alert('Lỗi tạo chuyến đi', JSON.stringify(tripError));
          }

          if (!tripError && tripData) {
            await AsyncStorage.setItem(STORAGE_KEYS.ACTIVE_TRIP, JSON.stringify(tripData));
            
            // Push the very first location point to DB immediately so the Web map shows the car instantly
            const { error: firstPointErr } = await supabase.from('driver_locations').insert({
              trip_id: tripData.id,
              latitude,
              longitude,
              speed_kmh: 0,
              is_moving: false,
              recorded_at: new Date().toISOString()
            });
            if (firstPointErr) console.warn('First point insert error', firstPointErr);

            const started = await startSmartTracking();
            if (started) {
              startHeartbeat();
              setupAppStateListener();
            } else {
              Alert.alert(
                'Lỗi định vị',
                "Không thể bắt đầu theo dõi vị trí. Vui lòng vào Cài đặt → Cấp quyền Vị trí → chọn 'Luôn luôn' (Always)."
              );
            }
          }
        }
      } else if (type === 'checkout' && isDriverRole) {
        await flushOfflineQueue(); // Push GPS points first

        const tripStr = await AsyncStorage.getItem(STORAGE_KEYS.ACTIVE_TRIP);
        if (tripStr) {
          const trip = JSON.parse(tripStr);
          await supabase
            .from('trips')
            .update({ status: 'completed', ended_at: new Date().toISOString() })
            .eq('id', trip.id);

          await AsyncStorage.multiRemove([
            STORAGE_KEYS.ACTIVE_TRIP, STORAGE_KEYS.LAST_LOCATION,
            STORAGE_KEYS.TOTAL_KM, STORAGE_KEYS.OFFLINE_QUEUE, STORAGE_KEYS.LAST_UPDATE_TIME,
          ]);

          await stopSmartTracking();
          stopHeartbeat();
          teardownAppStateListener();
        }
      }

      // STEP 6: Upload in background (fire-and-forget)
      flushAttendanceQueue().catch(err => {
        console.warn('[Camera] Background sync error:', err);
      });

      // STEP 7: Return after showing success for 1.2s
      setTimeout(() => router.back(), 1200);

    } catch (err: any) {
      console.error('[Camera] Error:', err);
      setStatusText('Đã xảy ra lỗi');
      setDone(false);
      // Still go back — data is queued locally
      setTimeout(() => router.back(), 1500);
    } finally {
      setLoading(false);
    }
  };

  // ─── Derived UI values ─────────────────────────────────────────
  const actionLabel =
    type === 'waypoint' ? 'BÁO CÁO TỚI BÃI' :
    type === 'checkout' ? 'CHỤP ẢNH TAN CA' :
    'CHỤP ẢNH VÀO CA';

  const actionColor = type === 'checkout' ? '#3b82f6' : '#10b981';
  const atCompany = location_label?.includes('Tại') ?? false;

  return (
    <View className="flex-1 bg-black">

      {/* ── Processing / Done overlay ─────────────────────────── */}
      {(loading || done) && (
        <View className="absolute inset-0 bg-black/90 z-50 items-center justify-center gap-5">
          {done
            ? <CheckCircle2 color="#10b981" size={72} />
            : <ActivityIndicator size="large" color="#10b981" />
          }
          <Text className="text-white font-bold text-2xl text-center px-8">{statusText}</Text>
          {done && (
            <Text className="text-slate-400 text-sm text-center px-12">
              Dữ liệu đã lưu offline. Hệ thống sẽ tự đồng bộ khi có mạng.
            </Text>
          )}
        </View>
      )}

      {/* ── Camera ───────────────────────────────────────────── */}
      <CameraView
        style={StyleSheet.absoluteFill}
        facing="front"
        ref={cameraRef}
      >
        <View
          className="flex-1 justify-between"
          style={{ paddingTop: insets.top + 8, paddingBottom: insets.bottom + 48 }}
        >
          {/* Top bar */}
          <View className="flex-row justify-between items-center px-5">
            <TouchableOpacity
              className="w-12 h-12 bg-black/50 rounded-full items-center justify-center"
              onPress={() => router.back()}
            >
              <X color="white" size={22} />
            </TouchableOpacity>

            {/* Location pill */}
            <View className="bg-black/50 px-4 py-2 rounded-full flex-row items-center gap-2">
              <Navigation size={13} color={atCompany ? '#10b981' : '#f59e0b'} />
              <Text className="text-white text-xs font-semibold">
                {location_label ?? 'Đang xác định vị trí...'}
              </Text>
            </View>
          </View>

          {/* Action label */}
          <View className="items-center">
            <View className="bg-black/60 px-8 py-3 rounded-full">
              <Text className="text-white font-black text-base tracking-widest">{actionLabel}</Text>
            </View>
          </View>

          {/* Capture button */}
          <View className="items-center">
            <TouchableOpacity
              className="w-24 h-24 rounded-full items-center justify-center border-4 border-white"
              style={{ backgroundColor: `${actionColor}50` }}
              onPress={handleCapture}
              disabled={loading || done}
            >
              <View
                className="w-20 h-20 rounded-full items-center justify-center"
                style={{ backgroundColor: actionColor }}
              >
                <CameraIcon color="#fff" size={36} />
              </View>
            </TouchableOpacity>
            <Text className="text-white/60 text-xs font-medium mt-4 tracking-widest">
              CHẠM ĐỂ CHỤP ẢNH
            </Text>
          </View>
        </View>
      </CameraView>
    </View>
  );
}
