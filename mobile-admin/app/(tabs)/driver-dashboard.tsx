import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, RefreshControl,
  ActivityIndicator, Platform
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter, useFocusEffect } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Location from 'expo-location';
import { supabase } from '@/src/lib/supabase';
import { useAuth } from '@/src/providers/AuthProvider';
import {
  Camera, MapPin, CheckCircle2 as CheckCircle, Navigation as NavigationIcon,
  WifiOff, Gauge, Route, Zap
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
      let trip = activeTripStr ? JSON.parse(activeTripStr) : null;
      
      // Verify with server to self-heal if trip was deleted manually
      if (trip) {
        const { data: serverTrip } = await supabase
          .from('trips')
          .select('status')
          .eq('id', trip.id)
          .maybeSingle();
          
        if (!serverTrip || serverTrip.status !== 'in_progress') {
           await AsyncStorage.removeItem(STORAGE_KEYS.ACTIVE_TRIP);
           await AsyncStorage.removeItem(STORAGE_KEYS.TOTAL_KM);
           await Location.stopLocationUpdatesAsync(LOCATION_TRACKING_TASK).catch(() => {});
           trip = null;
        }
      }
      setActiveTrip(trip);

      const kmStr = await AsyncStorage.getItem(STORAGE_KEYS.TOTAL_KM);
      setTotalKm(kmStr ? parseFloat(kmStr) : 0);

      const tracking = await Location.hasStartedLocationUpdatesAsync(LOCATION_TRACKING_TASK).catch(() => false);
      setIsTracking(tracking);

      const queueStr = await AsyncStorage.getItem(STORAGE_KEYS.OFFLINE_QUEUE);
      const queue = queueStr ? JSON.parse(queueStr) : [];
      setOfflineQueueCount(queue.length);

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
    await flushOfflineQueue();
    await loadData();
    setRefreshing(false);
  }, [user?.id]);

  const isCheckedIn = !!todayLog && !todayLog.check_out_time;
  const isCompleted = !!todayLog?.check_out_time;

  const getDayOfWeek = () => {
    const days = ['Chủ Nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
    const d = new Date();
    return `${days[d.getDay()]}, ${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
  };

  return (
    <View className="flex-1 bg-slate-50">
      {/* ── Premium Header ─────────────────────────────────────── */}
      <View
        className="rounded-b-[40px] pb-8 pt-4 px-6 z-10 shadow-lg shadow-emerald-900/20"
        style={{ paddingTop: insets.top + 10, elevation: 10 }}
      >
        <LinearGradient
          colors={['#022c22', '#064e3b', '#047857']}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
          style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderBottomLeftRadius: 40, borderBottomRightRadius: 40 }}
        />
        
        <View className="flex-row justify-between items-start mb-6">
          <View>
            <View className="flex-row items-center gap-2 mb-2">
              <View className="bg-emerald-500/20 px-3 py-1 rounded-full border border-emerald-500/30">
                <Text className="text-emerald-300 text-xs font-bold tracking-widest uppercase">🚛 Tài Xế</Text>
              </View>
              {isTracking && (
                <View className="bg-emerald-500 px-3 py-1 rounded-full flex-row items-center gap-1.5 shadow-sm shadow-emerald-500/50">
                  <View className="w-2 h-2 bg-white rounded-full animate-pulse" />
                  <Text className="text-white text-xs font-bold tracking-wider">LIVE</Text>
                </View>
              )}
            </View>
            <Text className="text-white text-[42px] leading-[48px] font-black tracking-tight" style={{ fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace' }}>
              {formatTime(currentTime)}
            </Text>
            <Text className="text-emerald-100/80 text-sm font-medium mt-1 tracking-wide">{getDayOfWeek()}</Text>
          </View>
          
          {offlineQueueCount > 0 && (
            <View className="bg-orange-500/90 backdrop-blur-sm px-3 py-2 rounded-2xl flex-row items-center gap-2 border border-orange-400/50 shadow-sm">
              <WifiOff size={14} color="#fff" />
              <Text className="text-white text-xs font-bold">{offlineQueueCount}</Text>
            </View>
          )}
        </View>

        {/* GPS Status Bar */}
        <View className="bg-black/20 backdrop-blur-md rounded-2xl p-4 flex-row items-center border border-white/10">
          <View className={`w-10 h-10 rounded-full items-center justify-center mr-3 ${isTracking ? 'bg-emerald-500/20' : 'bg-slate-500/20'}`}>
            <MapPin size={20} color={isTracking ? "#34d399" : "#94a3b8"} />
          </View>
          <View className="flex-1">
            <Text className="text-white font-bold text-sm">Trạng thái định vị</Text>
            <Text className="text-emerald-100/70 text-xs mt-0.5">
              {isTracking ? 'Hệ thống đang ghi nhận lộ trình' : 'Chưa bắt đầu chuyến đi'}
            </Text>
          </View>
        </View>
      </View>

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#059669']} tintColor="#059669" />
        }
      >
        <View className="px-5 pt-6">

          {loading ? (
            <View className="py-20 items-center">
              <ActivityIndicator size="large" color="#059669" />
            </View>
          ) : (
            <>
              {/* ── Status Cards ──────────────────────── */}
              <View className="flex-row gap-4 mb-6">
                <View className="flex-1 bg-white rounded-3xl p-5 shadow-sm shadow-slate-200/50 border border-slate-100">
                  <View className="w-8 h-8 rounded-full bg-emerald-50 items-center justify-center mb-3">
                    <CheckCircle size={16} color="#059669" />
                  </View>
                  <Text className="text-xs font-bold text-slate-400 mb-1 tracking-wider uppercase">Vào ca</Text>
                  <Text className="text-2xl font-black text-slate-800">
                    {formatTimeShort(todayLog?.check_in_time || todayLog?.created_at)}
                  </Text>
                </View>
                
                <View className={`flex-1 rounded-3xl p-5 border ${isCompleted ? 'bg-white border-blue-100 shadow-sm shadow-blue-100' : 'bg-slate-50 border-slate-100'}`}>
                  <View className={`w-8 h-8 rounded-full items-center justify-center mb-3 ${isCompleted ? 'bg-blue-50' : 'bg-slate-200/50'}`}>
                    <CheckCircle size={16} color={isCompleted ? "#2563eb" : "#94a3b8"} />
                  </View>
                  <Text className="text-xs font-bold text-slate-400 mb-1 tracking-wider uppercase">Tan ca</Text>
                  <Text className={`text-2xl font-black ${isCompleted ? 'text-slate-800' : 'text-slate-300'}`}>
                    {formatTimeShort(todayLog?.check_out_time)}
                  </Text>
                </View>
              </View>

              {/* Km today - Sleek Card */}
              {activeTrip && (
                <LinearGradient
                  colors={['#ffffff', '#f8fafc']}
                  className="rounded-3xl p-5 mb-6 border border-slate-100 shadow-sm shadow-slate-200/50 flex-row items-center justify-between"
                >
                  <View className="flex-row items-center gap-4">
                    <View className="w-12 h-12 bg-emerald-50 rounded-full items-center justify-center">
                      <Route size={24} color="#059669" />
                    </View>
                    <View>
                      <Text className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Quãng đường</Text>
                      <View className="flex-row items-end gap-1">
                        <Text className="text-2xl font-black text-slate-800 leading-none">{formatKm(totalKm)}</Text>
                        <Text className="text-sm font-bold text-slate-400 mb-0.5">km</Text>
                      </View>
                    </View>
                  </View>
                  <View className="bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100">
                    <Text className="text-emerald-600 text-xs font-bold">Hôm nay</Text>
                  </View>
                </LinearGradient>
              )}

              {/* ── Main Action Buttons ────────────────────── */}
              {!isCompleted ? (
                <View className="mb-8">
                  {/* Primary: Check-in / Check-out */}
                  <TouchableOpacity
                    className="rounded-[32px] overflow-hidden shadow-lg"
                    style={{ shadowColor: !todayLog ? '#059669' : '#2563eb', shadowOffset: { width: 0, height: 12 }, shadowOpacity: 0.3, shadowRadius: 16, elevation: 8 }}
                    onPress={() => router.push(
                      !todayLog ? '/camera-attendance?type=checkin' : '/camera-attendance?type=checkout'
                    )}
                  >
                    <LinearGradient
                      colors={!todayLog ? ['#10b981', '#047857'] : ['#3b82f6', '#1d4ed8']}
                      start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
                      style={{ paddingHorizontal: 24, paddingVertical: 32, position: 'relative' }}
                    >
                      {/* Decorative Background Icon */}
                      <View className="absolute -right-6 -bottom-6 opacity-10" style={{ transform: [{ rotate: '-15deg' }] }}>
                        <Camera size={160} color="#fff" />
                      </View>
                      
                      <View className="items-center justify-center w-full">
                        <View className="w-16 h-16 bg-white/20 rounded-full items-center justify-center mb-4 border border-white/30">
                          <Camera size={32} color="#fff" />
                        </View>
                        <Text className="text-white font-black text-2xl tracking-wide text-center">
                          {!todayLog ? 'BẮT ĐẦU CA LÀM' : 'KẾT THÚC CA LÀM'}
                        </Text>
                        <Text className="text-white/80 font-medium mt-2 text-sm text-center">
                          Chạm để chụp ảnh xác thực
                        </Text>
                      </View>
                    </LinearGradient>
                  </TouchableOpacity>

                  {/* Waypoint: chỉ hiện khi đang trong trip */}
                  {isCheckedIn && (
                    <TouchableOpacity
                      className="rounded-[28px] overflow-hidden mt-4 shadow-lg border border-amber-500/50"
                      style={{ shadowColor: '#d97706', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.3, shadowRadius: 12, elevation: 6 }}
                      onPress={() => router.push('/camera-attendance?type=waypoint')}
                    >
                      <LinearGradient
                        colors={['#f59e0b', '#d97706']}
                        start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
                        style={{ padding: 20, flexDirection: 'row', alignItems: 'center', position: 'relative' }}
                      >
                        {/* Decorative Background Icon */}
                        <View className="absolute -right-4 -bottom-4 opacity-10" style={{ transform: [{ rotate: '-15deg' }] }}>
                          <MapPin size={80} color="#fff" />
                        </View>

                        <View className="flex-row items-center gap-4 relative z-10 w-full">
                          <View className="w-14 h-14 bg-white/20 rounded-full items-center justify-center border border-white/30">
                            <MapPin size={28} color="#fff" />
                          </View>
                          <View className="flex-1 pr-2">
                            <Text className="text-white font-black text-xl tracking-wide">BÁO CÁO TỚI BÃI</Text>
                            <Text className="text-amber-100 text-xs font-medium mt-1">Ghi nhận điểm đến & chụp ảnh bãi</Text>
                          </View>
                        </View>
                      </LinearGradient>
                    </TouchableOpacity>
                  )}
                </View>
              ) : (
                /* Completed state */
                <View className="bg-white rounded-[32px] p-8 mb-8 items-center border border-emerald-100 shadow-sm shadow-emerald-100/50">
                  <View className="w-20 h-20 bg-emerald-50 rounded-full items-center justify-center mb-4">
                    <CheckCircle size={40} color="#10b981" />
                  </View>
                  <Text className="text-2xl font-black text-slate-800">Tuyệt vời!</Text>
                  <Text className="text-slate-500 text-center mt-2 leading-6">
                    Bạn đã hoàn thành xuất sắc ca làm việc hôm nay. Trở về nhà an toàn nhé!
                  </Text>
                  {Number(todayLog?.overtime_hours) > 0 && (
                    <View className="mt-5 bg-orange-50 px-5 py-2.5 rounded-full border border-orange-100">
                      <Text className="text-orange-600 font-bold">🔥 Tăng ca: {todayLog.overtime_hours} giờ</Text>
                    </View>
                  )}
                </View>
              )}

              {/* ── Recent Trips ───────────────────────────── */}
              {recentTrips.length > 0 && (
                <View className="mb-6">
                  <Text className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 ml-1">Lịch sử di chuyển</Text>
                  <View className="bg-white rounded-[32px] border border-slate-100 overflow-hidden shadow-sm shadow-slate-200/50">
                    {recentTrips.map((trip, idx) => {
                      const isLast = idx === recentTrips.length - 1;
                      const isActive = trip.status === 'in_progress';
                      const d = new Date(trip.started_at);
                      const dateStr = `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;

                      let duration = '--';
                      if (trip.ended_at) {
                        const diff = new Date(trip.ended_at).getTime() - new Date(trip.started_at).getTime();
                        const h = Math.floor(diff / 3600000);
                        const m = Math.floor((diff % 3600000) / 60000);
                        duration = h > 0 ? `${h}h ${m}m` : `${m} phút`;
                      }

                      return (
                        <View key={trip.id} className={`p-5 flex-row items-center ${!isLast ? 'border-b border-slate-50' : ''}`}>
                          <View className={`w-12 h-12 rounded-2xl items-center justify-center mr-4 ${isActive ? 'bg-emerald-50' : 'bg-slate-50'}`}>
                            {isActive ? <Gauge size={22} color="#059669" /> : <CheckCircle size={22} color="#94a3b8" />}
                          </View>
                          <View className="flex-1">
                            <View className="flex-row items-center justify-between mb-1">
                              <Text className="text-base font-bold text-slate-800">{dateStr}</Text>
                              {isActive && (
                                <View className="bg-emerald-100 px-2.5 py-1 rounded-full">
                                  <Text className="text-emerald-700 text-[10px] font-black uppercase tracking-wider">Đang chạy</Text>
                                </View>
                              )}
                            </View>
                            <Text className="text-sm text-slate-500 font-medium">
                              {trip.total_km ? `${parseFloat(trip.total_km).toFixed(1)} km` : '0.0 km'}
                              {trip.status === 'completed' && ` • ${duration}`}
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
