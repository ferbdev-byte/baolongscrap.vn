import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, ScrollView, RefreshControl,
  ActivityIndicator, TouchableOpacity, Alert,
} from 'react-native';
import { supabase } from '@/src/lib/supabase';
import {
  MapPin, Clock, CheckCircle, Calendar,
  Camera as CameraIcon, AlertCircle, Navigation,
} from 'lucide-react-native';
import { useAuth } from '@/src/providers/AuthProvider';
import { useRouter, useFocusEffect } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { checkGeofence, getLocationLabel, getAttendanceType, type GeofenceResult } from '@/src/lib/geofence';
import { flushAttendanceQueue, getPendingCount } from '@/src/lib/attendanceQueue';

export default function AttendanceScreen() {
  const { user } = useAuth();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [checkingLocation, setCheckingLocation] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [todayLog, setTodayLog] = useState<any>(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [geofence, setGeofence] = useState<GeofenceResult | null>(null);
  const [pendingCount, setPendingCount] = useState(0);
  const [standardCheckoutTime, setStandardCheckoutTime] = useState('17:30:00');

  // Live clock
  useEffect(() => {
    const t = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  // ─── Formatters ──────────────────────────────────────────────────
  const formatTimeFull = (d: Date) =>
    `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`;

  const formatDateFull = (d: Date) => {
    const days = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
    return `${days[d.getDay()]}, ${d.getDate()} tháng ${d.getMonth() + 1}, ${d.getFullYear()}`;
  };

  const formatTimeShort = (iso: string | null | undefined) => {
    if (!iso) return '--:--';
    const d = new Date(iso);
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  };

  // ─── Fetch attendance data ────────────────────────────────────────
  const fetchData = async () => {
    try {
      // Settings (standard checkout time only — no IP logic)
      const { data: settings } = await supabase
        .from('company_settings')
        .select('standard_checkout_time')
        .limit(1)
        .maybeSingle();
      if (settings?.standard_checkout_time) setStandardCheckoutTime(settings.standard_checkout_time);

      // Today's attendance log
      if (user?.id) {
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
          
        let optimisticLog = logData ?? null;

        // Check local queue for optimistic UI (if data hasn't synced to Supabase yet)
        const { getQueue } = require('@/src/lib/attendanceQueue');
        const queue = await getQueue();
        const pendingToday = queue.filter((q: any) => 
          !q.synced && q.userId === user.id && q.timestamp.startsWith(todayStr)
        );

        if (pendingToday.length > 0) {
          const checkin = pendingToday.find((q: any) => q.type === 'checkin');
          const checkout = pendingToday.find((q: any) => q.type === 'checkout');
          
          if (!optimisticLog && checkin) {
             optimisticLog = {
               created_at: checkin.timestamp,
               check_in_time: checkin.timestamp,
               attendance_type: checkin.attendanceType,
               location_note: checkin.locationNote,
             };
          }
          if (optimisticLog && checkout) {
             optimisticLog.check_out_time = checkout.timestamp;
          }
        }
        
        setTodayLog(optimisticLog);
      }

      // Pending offline count
      const pending = await getPendingCount();
      setPendingCount(pending);
    } catch (err) {
      console.error('[Attendance] fetchData error:', err);
    } finally {
      setLoading(false);
    }
  };

  // ─── Check geofence ──────────────────────────────────────────────
  const checkLocation = useCallback(async () => {
    setCheckingLocation(true);
    const result = await checkGeofence();
    setGeofence(result);
    setCheckingLocation(false);
  }, []);

  useFocusEffect(useCallback(() => {
    setLoading(true);
    fetchData();
    checkLocation();

    // Flush any offline queue when screen is focused
    flushAttendanceQueue().then(({ success, failed }) => {
      if (success > 0) {
        setPendingCount(prev => Math.max(0, prev - success));
      }
    });
  }, [user?.id]));

  const onRefresh = async () => {
    setRefreshing(true);
    await Promise.all([fetchData(), checkLocation()]);
    await flushAttendanceQueue();
    setRefreshing(false);
  };

  // ─── Derived state ───────────────────────────────────────────────
  const isCheckedIn = !!todayLog && !todayLog.check_out_time;
  const isCompleted = !!todayLog?.check_out_time;
  const atCompany = geofence?.status === 'at_company';

  // ─── Navigate to camera-attendance with geofence context ─────────
  const goToCamera = (type: 'checkin' | 'checkout' | 'waypoint') => {
    const params = new URLSearchParams({
      type,
      attendance_type: geofence ? getAttendanceType(geofence.status) : 'remote',
      location_label: geofence ? getLocationLabel(geofence) : '',
    });
    router.push(`/camera-attendance?${params.toString()}`);
  };

  const showSyncError = async () => {
    try {
      const { getQueue } = require('@/src/lib/attendanceQueue');
      const queue = await getQueue();
      const pending = queue.filter((q: any) => !q.synced);
      if (pending.length > 0 && pending[0].error) {
        Alert.alert('Chi tiết lỗi đồng bộ', pending[0].error);
      } else {
        Alert.alert('Trạng thái', 'Các bản ghi đang chờ tải lên server khi có mạng.');
      }
    } catch (e) {}
  };

  // ─── UI ──────────────────────────────────────────────────────────
  return (
    <View className="flex-1 bg-[#F8FAFC]">
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#10b981']}
            tintColor="#10b981"
          />
        }
      >
        {/* ── Header ──────────────────────────────────────────── */}
        <View
          className="pb-10 px-6 rounded-b-[40px] overflow-hidden shadow-lg mb-6 z-10"
          style={{ paddingTop: (insets?.top || 0) + 20 }}
        >
          <LinearGradient
            colors={['#064e3b', '#065f46']}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
            style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
          />

          {/* Pending badge */}
          {pendingCount > 0 && (
            <TouchableOpacity 
              className="absolute top-4 right-4 bg-orange-500 px-3 py-1.5 rounded-full"
              onPress={showSyncError}
            >
              <Text className="text-white text-xs font-bold">{pendingCount} chờ đồng bộ (Nhấn xem lỗi)</Text>
            </TouchableOpacity>
          )}

          <Text className="text-emerald-300 font-bold text-xs tracking-widest uppercase mb-2">Chấm Công</Text>
          <Text className="text-white text-4xl font-black tracking-tight mb-1">
            {formatTimeFull(currentTime)}
          </Text>
          <Text className="text-emerald-200 text-sm font-medium">{formatDateFull(currentTime)}</Text>

          {/* Geofence status pill */}
          <View className="mt-4 flex-row items-center gap-2">
            {checkingLocation ? (
              <ActivityIndicator size="small" color="#6ee7b7" />
            ) : (
              <View className={`w-2 h-2 rounded-full ${atCompany ? 'bg-emerald-400' : 'bg-amber-400'}`} />
            )}
            <Text className="text-emerald-100 text-sm font-medium">
              {checkingLocation
                ? 'Đang xác định vị trí...'
                : geofence
                  ? getLocationLabel(geofence)
                  : 'Vị trí chưa xác định'}
            </Text>
          </View>
        </View>

        <View className="px-5 pb-28">

          {loading ? (
            <View className="py-20 items-center">
              <ActivityIndicator size="large" color="#10b981" />
            </View>
          ) : (
            <>
              {/* ── Today Status ────────────────────────────────── */}
              <View
                className="bg-white rounded-[28px] p-5 mb-5 border border-slate-100"
                style={{ elevation: 4, shadowColor: '#94a3b8', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 12 }}
              >
                <Text className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Trạng thái hôm nay</Text>

                <View className="flex-row gap-4 mb-4">
                  <View className="flex-1 bg-emerald-50 rounded-2xl p-4 items-center">
                    <Text className="text-xs font-bold text-emerald-600 mb-1">VÀO CA</Text>
                    <Text className="text-2xl font-black text-emerald-800">
                      {formatTimeShort(todayLog?.check_in_time || todayLog?.created_at)}
                    </Text>
                  </View>
                  <View className={`flex-1 rounded-2xl p-4 items-center ${isCompleted ? 'bg-blue-50' : 'bg-slate-50'}`}>
                    <Text className={`text-xs font-bold mb-1 ${isCompleted ? 'text-blue-600' : 'text-slate-400'}`}>TAN CA</Text>
                    <Text className={`text-2xl font-black ${isCompleted ? 'text-blue-800' : 'text-slate-300'}`}>
                      {formatTimeShort(todayLog?.check_out_time)}
                    </Text>
                  </View>
                </View>

                {/* Attendance type badge */}
                {todayLog && (
                  <View className={`flex-row items-center gap-2 px-3 py-2 rounded-xl ${todayLog.attendance_type === 'office' ? 'bg-emerald-50' : 'bg-amber-50'}`}>
                    <MapPin size={14} color={todayLog.attendance_type === 'office' ? '#10b981' : '#f59e0b'} />
                    <Text className={`text-xs font-bold ${todayLog.attendance_type === 'office' ? 'text-emerald-700' : 'text-amber-700'}`}>
                      {todayLog.attendance_type === 'office' ? 'Tại công ty' : `Công tác${todayLog.location_note ? ` · ${todayLog.location_note}` : ''}`}
                    </Text>
                    {Number(todayLog.overtime_hours) > 0 && (
                      <View className="ml-auto bg-orange-100 px-2 py-0.5 rounded-full">
                        <Text className="text-orange-700 text-xs font-bold">🔥 +{todayLog.overtime_hours}h</Text>
                      </View>
                    )}
                  </View>
                )}
              </View>

              {/* ── Action Buttons ──────────────────────────────── */}
              {!isCompleted ? (
                <View className="gap-4 mb-5">
                  {/* Primary: Check-in / Check-out */}
                  <TouchableOpacity
                    className="rounded-[24px] overflow-hidden"
                    style={{
                      elevation: 10,
                      shadowColor: !todayLog ? '#10b981' : '#3b82f6',
                      shadowOffset: { width: 0, height: 8 },
                      shadowOpacity: 0.45,
                      shadowRadius: 16,
                    }}
                    onPress={() => goToCamera(!todayLog ? 'checkin' : 'checkout')}
                  >
                    <LinearGradient
                      colors={!todayLog ? ['#10b981', '#059669'] : ['#3b82f6', '#2563eb']}
                      start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
                      style={{ paddingVertical: 28, paddingHorizontal: 24, alignItems: 'center', overflow: 'hidden' }}
                    >
                      {/* Background camera icon */}
                      <View style={{ position: 'absolute', right: 16, top: 16, opacity: 0.1 }}>
                        <CameraIcon size={80} color="#fff" />
                      </View>

                      <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
                        <CameraIcon size={32} color="#fff" />
                      </View>
                      <Text style={{ color: '#fff', fontWeight: '900', fontSize: 22, marginBottom: 4 }}>
                        {!todayLog ? 'CHỤP ẢNH VÀO CA' : 'CHỤP ẢNH TAN CA'}
                      </Text>

                      {/* Location context */}
                      <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8, backgroundColor: 'rgba(0,0,0,0.1)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 99 }}>
                        <Navigation size={12} color="#fff" />
                        <Text style={{ color: 'rgba(255,255,255,0.9)', fontSize: 12, fontWeight: '600', marginLeft: 6 }}>
                          {geofence
                            ? `${atCompany ? 'Tại công ty' : 'Ngoài công ty'} · ${geofence.distanceMeters < 9999 ? `${geofence.distanceMeters}m từ kho` : 'GPS chờ...'}`
                            : 'GPS đang khởi động...'}
                        </Text>
                      </View>
                    </LinearGradient>
                  </TouchableOpacity>

                  {/* Waypoint: chỉ khi đã check-in */}
                  {isCheckedIn && (
                    <TouchableOpacity
                      style={{ borderRadius: 20, overflow: 'hidden', elevation: 4, shadowColor: '#f59e0b', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8 }}
                      onPress={() => goToCamera('waypoint')}
                    >
                      <LinearGradient
                        colors={['#f59e0b', '#d97706']}
                        start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
                        style={{ paddingVertical: 20, paddingHorizontal: 24, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}
                      >
                        <Navigation size={22} color="#fff" />
                        <View style={{ marginLeft: 12 }}>
                          <Text style={{ color: '#fff', fontWeight: '900', fontSize: 16 }}>BÁO CÁO TỚI BÃI</Text>
                          <Text style={{ color: 'rgba(255,251,235,0.9)', fontSize: 12, fontWeight: '500', marginTop: 2 }}>Chụp ảnh + ghi điểm dừng</Text>
                        </View>
                      </LinearGradient>
                    </TouchableOpacity>
                  )}
                </View>
              ) : (
                /* Completed */
                <View
                  className="bg-white rounded-[28px] p-6 mb-5 items-center border border-emerald-100"
                  style={{ elevation: 2 }}
                >
                  <View className="w-16 h-16 bg-emerald-50 rounded-full items-center justify-center mb-3">
                    <CheckCircle size={36} color="#10b981" />
                  </View>
                  <Text className="text-xl font-black text-slate-800">Đã hoàn thành ca!</Text>
                  <Text className="text-slate-500 text-sm mt-1 text-center">
                    Bạn đã chấm công đầy đủ hôm nay. Nghỉ ngơi nhé 🎉
                  </Text>
                </View>
              )}

              {/* ── Quick Links ─────────────────────────────────── */}
              <View className="flex-row gap-3 mt-2">
                <TouchableOpacity
                  className="flex-1 flex-row items-center justify-center p-4 bg-white rounded-2xl border border-slate-200 gap-2"
                  style={{ elevation: 1 }}
                  onPress={() => router.push('/history')}
                >
                  <Calendar size={18} color="#475569" />
                  <Text className="text-sm font-bold text-slate-600">Lịch sử</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  className="flex-1 flex-row items-center justify-center p-4 bg-white rounded-2xl border border-rose-100 gap-2"
                  style={{ elevation: 1 }}
                  onPress={() => router.push('/leave')}
                >
                  <AlertCircle size={18} color="#e11d48" />
                  <Text className="text-sm font-bold text-rose-600">Xin nghỉ phép</Text>
                </TouchableOpacity>
              </View>

              {/* Refresh location */}
              <TouchableOpacity
                className="mt-4 flex-row items-center justify-center p-3 gap-2"
                onPress={checkLocation}
                disabled={checkingLocation}
              >
                {checkingLocation
                  ? <ActivityIndicator size="small" color="#10b981" />
                  : <MapPin size={16} color="#10b981" />
                }
                <Text className="text-emerald-700 text-sm font-semibold">
                  {checkingLocation ? 'Đang cập nhật vị trí...' : 'Cập nhật vị trí GPS'}
                </Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
