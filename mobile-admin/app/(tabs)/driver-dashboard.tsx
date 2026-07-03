import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, RefreshControl,
  ActivityIndicator, Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter, useFocusEffect } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Location from 'expo-location';
import { supabase } from '@/src/lib/supabase';
import { useAuth } from '@/src/providers/AuthProvider';
import {
  Camera, MapPin, CheckCircle, Clock, Navigation,
  Wifi, WifiOff, AlertCircle, Gauge, Route,
} from 'lucide-react-native';
import { LOCATION_TRACKING_TASK, flushOfflineQueue } from '@/src/lib/backgroundLocation';

const STORAGE_KEYS = {
  ACTIVE_TRIP: '@active_trip',
  TOTAL_KM: '@total_km',
  OFFLINE_QUEUE: '@location_offline_queue',
};

export default function DriverDashboardScreen() {
  const { user } = useAuth();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [todayLog, setTodayLog] = useState<any>(null);
  const [activeTrip, setActiveTrip] = useState<any>(null);
  const [totalKm, setTotalKm] = useState(0);
  const [isTracking, setIsTracking] = useState(false);
  const [offlineQueueCount, setOfflineQueueCount] = useState(0);
  const [recentTrips, setRecentTrips] = useState<any[]>([]);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Clock
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (d: Date) =>
    `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`;

  const formatTimeShort = (iso: string | null) => {
    if (!iso) return '--:--';
    const d = new Date(iso);
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  };

  const formatKm = (km: number) => km.toFixed(1);

  const loadData = async () => {
    if (!user?.id) return;
    try {
      // 1. Attendance log hôm nay
      const todayStr = new Date().toISOString().split('T')[0];
      const { data: logData } = await supabase
        .from('attendance_logs')
        .select('*')
        .eq('user_id', user.id)
        .gte('created_at', `${todayStr}T00:00:00Z`)
        .lte('created_at', `${todayStr}T23:59:59Z`)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      setTodayLog(logData || null);

      // 2. Active trip từ AsyncStorage
      const activeTripStr = await AsyncStorage.getItem(STORAGE_KEYS.ACTIVE_TRIP);
      const trip = activeTripStr ? JSON.parse(activeTripStr) : null;
      setActiveTrip(trip);

      // 3. Tổng km
      const kmStr = await AsyncStorage.getItem(STORAGE_KEYS.TOTAL_KM);
      setTotalKm(kmStr ? parseFloat(kmStr) : 0);

      // 4. Tracking đang chạy không?
      const tracking = await Location.hasStartedLocationUpdatesAsync(LOCATION_TRACKING_TASK).catch(() => false);
      setIsTracking(tracking);

      // 5. Offline queue count
      const queueStr = await AsyncStorage.getItem(STORAGE_KEYS.OFFLINE_QUEUE);
      const queue = queueStr ? JSON.parse(queueStr) : [];
      setOfflineQueueCount(queue.length);

      // 6. Lịch sử 5 chuyến gần nhất
      const { data: trips } = await supabase
        .from('trips')
        .select('id, status, started_at, ended_at, total_km')
        .eq('driver_id', user.id)
        .order('started_at', { ascending: false })
        .limit(5);

      setRecentTrips(trips || []);

    } catch (err) {
      console.error('[DriverDashboard] loadData error:', err);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(useCallback(() => {
    loadData();
  }, [user?.id]));

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    // Try flush offline queue when user manually refreshes
    await flushOfflineQueue();
    await loadData();
    setRefreshing(false);
  }, [user?.id]);

  // Determine check-in / check-out state
  const isCheckedIn = !!todayLog && !todayLog.check_out_time;
  const isCompleted = !!todayLog?.check_out_time;

  const getDayOfWeek = () => {
    const days = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
    const d = new Date();
    return `${days[d.getDay()]}, ${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
  };

  return (
    <View className="flex-1 bg-[#F0F4F8]">
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#10b981']} tintColor="#10b981" />
        }
      >
        {/* ── Header ─────────────────────────────────────── */}
        <View
          className="rounded-b-[40px] overflow-hidden pb-8 px-6 z-10"
          style={{ paddingTop: insets.top + 16, shadowColor: '#0f172a', shadowOpacity: 0.3, elevation: 8 }}
        >
          <LinearGradient
            colors={['#064e3b', '#065f46']}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
            style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
          />
          <View className="flex-row justify-between items-start">
            <View>
              <Text className="text-emerald-300 text-xs font-bold tracking-widest uppercase mb-1">🚛 Tài Xế</Text>
              <Text className="text-white text-4xl font-black tracking-tight">
                {formatTime(currentTime)}
              </Text>
              <Text className="text-emerald-200 text-sm font-medium mt-1">{getDayOfWeek()}</Text>
            </View>
            {/* Offline badge */}
            {offlineQueueCount > 0 && (
              <View className="bg-orange-500 px-3 py-1.5 rounded-full flex-row items-center gap-1.5">
                <WifiOff size={12} color="#fff" />
                <Text className="text-white text-xs font-bold">{offlineQueueCount} queue</Text>
              </View>
            )}
          </View>

          {/* Tracking status pill */}
          <View className="mt-4 flex-row items-center gap-2">
            <View className={`w-2 h-2 rounded-full ${isTracking ? 'bg-emerald-400' : 'bg-slate-400'}`}
              style={isTracking ? { shadowColor: '#10b981', shadowOpacity: 1, shadowRadius: 4 } : {}} />
            <Text className="text-emerald-100 text-sm font-medium">
              {isTracking ? 'GPS đang theo dõi lộ trình' : 'GPS không hoạt động'}
            </Text>
          </View>
        </View>

        <View className="px-5 pt-5 pb-28">

          {loading ? (
            <View className="py-20 items-center">
              <ActivityIndicator size="large" color="#10b981" />
            </View>
          ) : (
            <>
              {/* ── Today Status Card ──────────────────────── */}
              <View
                className="bg-white rounded-[28px] p-5 mb-5 border border-slate-100"
                style={{ elevation: 4, shadowColor: '#94a3b8', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 12 }}
              >
                <Text className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Ca làm hôm nay</Text>

                <View className="flex-row gap-4 mb-5">
                  {/* Check-in */}
                  <View className="flex-1 bg-emerald-50 rounded-2xl p-4 items-center">
                    <Text className="text-xs font-bold text-emerald-600 mb-1">VÀO CA</Text>
                    <Text className="text-2xl font-black text-emerald-800">
                      {formatTimeShort(todayLog?.check_in_time || todayLog?.created_at)}
                    </Text>
                  </View>
                  {/* Check-out */}
                  <View className={`flex-1 rounded-2xl p-4 items-center ${isCompleted ? 'bg-blue-50' : 'bg-slate-50'}`}>
                    <Text className={`text-xs font-bold mb-1 ${isCompleted ? 'text-blue-600' : 'text-slate-400'}`}>TAN CA</Text>
                    <Text className={`text-2xl font-black ${isCompleted ? 'text-blue-800' : 'text-slate-300'}`}>
                      {formatTimeShort(todayLog?.check_out_time)}
                    </Text>
                  </View>
                </View>

                {/* Km today */}
                {activeTrip && (
                  <View className="flex-row items-center bg-slate-50 rounded-2xl p-3 gap-3">
                    <View className="w-10 h-10 bg-emerald-100 rounded-full items-center justify-center">
                      <Route size={20} color="#059669" />
                    </View>
                    <View>
                      <Text className="text-xs text-slate-500 font-medium">Km đã đi hôm nay</Text>
                      <Text className="text-xl font-black text-slate-800">{formatKm(totalKm)} km</Text>
                    </View>
                    {isTracking && (
                      <View className="ml-auto bg-emerald-100 px-2 py-1 rounded-full">
                        <Text className="text-emerald-700 text-xs font-bold">● LIVE</Text>
                      </View>
                    )}
                  </View>
                )}
              </View>

              {/* ── Main Action Buttons ────────────────────── */}
              {!isCompleted ? (
                <View className="gap-4 mb-5">
                  {/* Primary: Check-in / Check-out */}
                  <TouchableOpacity
                    className="rounded-[24px] overflow-hidden"
                    style={{ elevation: 8, shadowColor: '#10b981', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.4, shadowRadius: 16 }}
                    onPress={() => router.push(
                      !todayLog ? '/camera-attendance?type=checkin' : '/camera-attendance?type=checkout'
                    )}
                  >
                    <LinearGradient
                      colors={!todayLog ? ['#10b981', '#059669'] : ['#3b82f6', '#2563eb']}
                      start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
                      className="p-6 items-center"
                    >
                      <View className="absolute right-4 top-4 opacity-10">
                        <Camera size={80} color="#fff" />
                      </View>
                      <Camera size={36} color="#fff" />
                      <Text className="text-white font-black text-xl mt-3">
                        {!todayLog ? 'CHỤP ẢNH VÀO CA' : 'CHỤP ẢNH TAN CA'}
                      </Text>
                      <View className="flex-row items-center gap-1 mt-2 bg-black/10 px-3 py-1 rounded-full">
                        <MapPin size={12} color="#fff" />
                        <Text className="text-white/90 text-xs font-medium">Kèm GPS tự động</Text>
                      </View>
                    </LinearGradient>
                  </TouchableOpacity>

                  {/* Waypoint: chỉ hiện khi đang trong trip */}
                  {isCheckedIn && (
                    <TouchableOpacity
                      className="rounded-[24px] overflow-hidden"
                      style={{ elevation: 4, shadowColor: '#f59e0b', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8 }}
                      onPress={() => router.push('/camera-attendance?type=waypoint')}
                    >
                      <LinearGradient
                        colors={['#f59e0b', '#d97706']}
                        start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
                        className="p-5 items-center flex-row justify-center gap-3"
                      >
                        <Navigation size={24} color="#fff" />
                        <View>
                          <Text className="text-white font-black text-base">BÁO CÁO TỚI BÃI</Text>
                          <Text className="text-amber-100 text-xs font-medium">Ghi điểm dừng + chụp ảnh</Text>
                        </View>
                      </LinearGradient>
                    </TouchableOpacity>
                  )}
                </View>
              ) : (
                /* Completed state */
                <View
                  className="bg-white rounded-[28px] p-6 mb-5 items-center border border-emerald-100"
                  style={{ elevation: 2 }}
                >
                  <View className="w-16 h-16 bg-emerald-50 rounded-full items-center justify-center mb-3">
                    <CheckCircle size={36} color="#10b981" />
                  </View>
                  <Text className="text-xl font-black text-slate-800">Đã hoàn thành ca!</Text>
                  <Text className="text-slate-500 text-sm mt-1">
                    Bạn đã chấm công đầy đủ hôm nay. Nghỉ ngơi nhé 🎉
                  </Text>
                  {Number(todayLog?.overtime_hours) > 0 && (
                    <View className="mt-3 bg-orange-50 px-4 py-2 rounded-full">
                      <Text className="text-orange-700 font-bold">🔥 Tăng ca: {todayLog.overtime_hours} giờ</Text>
                    </View>
                  )}
                </View>
              )}

              {/* ── Recent Trips ───────────────────────────── */}
              {recentTrips.length > 0 && (
                <View>
                  <Text className="text-base font-black text-slate-800 mb-3 ml-1">Lịch sử chuyến đi</Text>
                  <View
                    className="bg-white rounded-[24px] border border-slate-100 overflow-hidden"
                    style={{ elevation: 2 }}
                  >
                    {recentTrips.map((trip, idx) => {
                      const isLast = idx === recentTrips.length - 1;
                      const isActive = trip.status === 'in_progress';
                      const d = new Date(trip.started_at);
                      const dateStr = `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;

                      // Duration
                      let duration = '--';
                      if (trip.ended_at) {
                        const diff = new Date(trip.ended_at).getTime() - new Date(trip.started_at).getTime();
                        const h = Math.floor(diff / 3600000);
                        const m = Math.floor((diff % 3600000) / 60000);
                        duration = h > 0 ? `${h}h ${m}m` : `${m} phút`;
                      }

                      return (
                        <View
                          key={trip.id}
                          className={`p-4 flex-row items-center ${!isLast ? 'border-b border-slate-50' : ''}`}
                        >
                          <View className={`w-10 h-10 rounded-2xl items-center justify-center mr-4 ${isActive ? 'bg-emerald-50' : 'bg-slate-50'}`}>
                            {isActive
                              ? <Gauge size={20} color="#10b981" />
                              : <CheckCircle size={20} color="#94a3b8" />
                            }
                          </View>
                          <View className="flex-1">
                            <View className="flex-row items-center gap-2">
                              <Text className="text-sm font-bold text-slate-800">{dateStr}</Text>
                              {isActive && (
                                <View className="bg-emerald-100 px-2 py-0.5 rounded-full">
                                  <Text className="text-emerald-700 text-xs font-bold">● Đang chạy</Text>
                                </View>
                              )}
                            </View>
                            <Text className="text-xs text-slate-500 mt-0.5">
                              {trip.total_km ? `${parseFloat(trip.total_km).toFixed(1)} km` : '0.0 km'}
                              {trip.status === 'completed' && ` · ${duration}`}
                            </Text>
                          </View>
                        </View>
                      );
                    })}
                  </View>
                </View>
              )}
            </>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
