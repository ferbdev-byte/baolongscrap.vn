import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, RefreshControl, ActivityIndicator, TouchableOpacity, Alert, Modal, TextInput } from 'react-native';
import { supabase } from '@/src/lib/supabase';
import { Wifi, Clock, AlertCircle, MapPin } from 'lucide-react-native';
import * as Location from 'expo-location';
import { useAuth } from '@/src/providers/AuthProvider';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function AttendanceScreen() {
  const { user } = useAuth();
  const insets = useSafeAreaInsets();
  const [currentIP, setCurrentIP] = useState('');
  const [officeIPs, setOfficeIPs] = useState<string[]>([]);
  const [isAtOffice, setIsAtOffice] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [todayLog, setTodayLog] = useState<any>(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [standardCheckoutTime, setStandardCheckoutTime] = useState('17:30:00');

  const [showNoteModal, setShowNoteModal] = useState(false);
  const [remoteNote, setRemoteNote] = useState('');
  const [currentLocation, setCurrentLocation] = useState<Location.LocationObject | null>(null);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTimeFull = (d: Date) => {
    if (!d || isNaN(d.getTime())) return '--:--:--';
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`;
  };

  const formatDateFull = (d: Date) => {
    if (!d || isNaN(d.getTime())) return '--';
    const days = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
    return `${days[d.getDay()]}, ${d.getDate()} tháng ${d.getMonth() + 1}, ${d.getFullYear()}`;
  };

  const formatTimeShort = (isoStr: string | null | undefined) => {
    if (!isoStr) return '--:--';
    const d = new Date(isoStr);
    if (isNaN(d.getTime())) return '--:--';
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  };

  const fetchData = async () => {
    try {
      let ip = '';
      try {
        const ipRes = await fetch('https://api.ipify.org?format=json');
        const ipData = await ipRes.json();
        ip = ipData.ip || '';
        setCurrentIP(ip);
      } catch (err) {
        console.warn('IP fetch error', err);
      }

      const { data: settingsData } = await supabase
        .from('company_settings')
        .select('office_ips, standard_checkout_time')
        .limit(1)
        .single();
      
      let allowedIPs: string[] = [];
      if (settingsData) {
        if (settingsData.office_ips) allowedIPs = settingsData.office_ips;
        if (settingsData.standard_checkout_time) setStandardCheckoutTime(settingsData.standard_checkout_time);
        setOfficeIPs(allowedIPs);
      }

      setIsAtOffice(ip ? allowedIPs.includes(ip) : false);

      if (user && user.id) {
        const todayStr = new Date().toISOString().split('T')[0];
        const { data: logData } = await supabase
          .from('attendance_logs')
          .select('*')
          .eq('user_id', user.id)
          .gte('created_at', `${todayStr}T00:00:00Z`)
          .lte('created_at', `${todayStr}T23:59:59Z`)
          .order('created_at', { ascending: false })
          .limit(1)
          .single();
        
        setTodayLog(logData || null);
      }
    } catch (error) {
      console.log('Error fetching attendance data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchData();
    setRefreshing(false);
  }, []);

  const saveAttendanceLog = async (type: 'office' | 'remote', note?: string, lat?: number, lng?: number) => {
    try {
      setLoading(true);
      if (!todayLog) {
        const { error } = await supabase.from('attendance_logs').insert([
          {
            user_id: user?.id,
            ip_address: currentIP,
            device_info: 'Mobile App',
            attendance_type: type,
            location_note: note || null,
            latitude: lat || null,
            longitude: lng || null
          }
        ]);
        if (error) throw error;
        Alert.alert('Thành công', 'Đã chấm công (Check-in) thành công!');
      } else if (!todayLog.check_out_time) {
        const now = new Date();
        const checkoutISO = now.toISOString();
        
        let otHours = 0;
        const [stdHour, stdMinute] = standardCheckoutTime.split(':').map(Number);
        
        const stdCheckoutDate = new Date(now);
        stdCheckoutDate.setHours(stdHour || 17, stdMinute || 30, 0, 0);
        
        if (now > stdCheckoutDate) {
           const diffMs = now.getTime() - stdCheckoutDate.getTime();
           otHours = parseFloat((diffMs / (1000 * 60 * 60)).toFixed(2));
        }

        const { error } = await supabase
          .from('attendance_logs')
          .update({ 
            check_out_time: checkoutISO,
            overtime_hours: otHours
          })
          .eq('id', todayLog.id);
        if (error) throw error;
        Alert.alert('Thành công', `Đã tan làm thành công!${otHours > 0 ? `\n🔥 Ghi nhận tăng ca: ${otHours} giờ.` : ''}`);
      } else {
        Alert.alert('Thông báo', 'Bạn đã hoàn tất chấm công cho hôm nay rồi.');
      }
      await fetchData();
    } catch (error) {
      console.log('Save attendance error:', error);
      Alert.alert('Lỗi', 'Không thể lưu dữ liệu chấm công. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  const handleAttendance = async () => {
    if (!isAtOffice) {
      try {
        setLoading(true);
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          Alert.alert('Lỗi', 'Cần cấp quyền vị trí để chấm công công tác.');
          setLoading(false);
          return;
        }
        let loc = await Location.getCurrentPositionAsync({});
        setCurrentLocation(loc);
        setRemoteNote('');
        setShowNoteModal(true);
        setLoading(false);
      } catch (e) {
        Alert.alert('Lỗi', 'Không thể lấy vị trí. Vui lòng bật GPS.');
        setLoading(false);
      }
      return;
    }

    await saveAttendanceLog('office');
  };

  const submitRemoteAttendance = async () => {
    if (!todayLog && !remoteNote.trim()) {
      Alert.alert('Lỗi', 'Vui lòng nhập lý do/ghi chú công tác.');
      return;
    }
    setShowNoteModal(false);
    await saveAttendanceLog('remote', remoteNote, currentLocation?.coords.latitude, currentLocation?.coords.longitude);
  };

  const renderHeader = () => (
    <View
      className="pb-10 px-6 rounded-b-[40px] overflow-hidden shadow-lg mb-8 z-10"
      style={{ paddingTop: (insets?.top || 0) + 20, shadowColor: '#0f172a', shadowOpacity: 0.3 }}
    >
      <LinearGradient colors={['#0f172a', '#020617']} start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }} />
      <Text className="text-blue-400 font-bold text-xs tracking-widest uppercase mb-2 relative z-10">Attendance</Text>
      <Text className="text-white text-4xl font-black tracking-tight relative z-10 mb-4">Chấm công</Text>
    </View>
  );

  return (
    <View className="flex-1 bg-[#F8FAFC]">
      <ScrollView 
        className="flex-1"
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#3b82f6']} tintColor={'#ffffff'} />}
      >
        {renderHeader()}

        <View className="px-6 pb-24">
          <View className="items-center mb-10">
            <Text className="text-6xl font-black text-slate-800 tracking-tighter mb-2">
              {formatTimeFull(currentTime)}
            </Text>
            <Text className="text-lg font-bold text-slate-500 uppercase tracking-widest">
              {formatDateFull(currentTime)}
            </Text>
          </View>

          <View 
            className="bg-white rounded-[28px] p-6 border border-slate-100 mb-8 items-center"
            style={{ elevation: 4, shadowColor: '#94a3b8', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 12 }}
          >
            {loading ? (
              <ActivityIndicator size="large" color="#3b82f6" />
            ) : (
              <View className="w-full items-center">
                <View className={`w-20 h-20 rounded-full items-center justify-center mb-4 ${isAtOffice ? 'bg-emerald-50' : 'bg-rose-50'}`}>
                  {isAtOffice ? <Wifi size={40} color="#10b981" /> : <AlertCircle size={40} color="#f43f5e" />}
                </View>
                
                <Text className="text-xl font-black text-slate-800 mb-2 text-center">
                  {isAtOffice ? 'Đã kết nối WiFi Công ty' : 'Chưa kết nối WiFi Công ty'}
                </Text>
                
                <Text className="text-sm font-medium text-slate-500 text-center mb-6">
                  IP hiện tại của bạn: <Text className="font-bold text-slate-700">{currentIP || 'Đang quét...'}</Text>
                </Text>

                <TouchableOpacity 
                  className={`w-full py-5 rounded-[20px] flex-row justify-center items-center gap-3 ${todayLog?.check_out_time ? 'bg-slate-300' : (isAtOffice ? 'bg-emerald-500' : 'bg-orange-500')}`}
                  style={{ elevation: 4, shadowColor: !todayLog?.check_out_time ? (isAtOffice ? '#10b981' : '#f97316') : 'transparent', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8 }}
                  disabled={!!(todayLog && todayLog.check_out_time)}
                  onPress={handleAttendance}
                >
                  <Clock size={24} color={!todayLog?.check_out_time ? "#ffffff" : "#94a3b8"} />
                  <Text className={`font-black text-xl tracking-wide ${!todayLog?.check_out_time ? 'text-white' : 'text-slate-400'}`}>
                    {!todayLog ? (isAtOffice ? 'Chấm công (Check-in)' : 'Chấm công (Công tác)') : (todayLog.check_out_time ? 'Đã hoàn tất' : (isAtOffice ? 'Tan làm (Check-out)' : 'Tan làm (Công tác)'))}
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          {todayLog ? (
            <View>
              <Text className="text-xl font-black text-slate-800 mb-4 px-1">Lịch sử hôm nay</Text>
              <View className="bg-white rounded-[24px] p-5 border border-slate-100" style={{ elevation: 2, shadowColor: '#94a3b8', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 8 }}>
                <View className="flex-row items-center justify-between mb-4 border-b border-slate-50 pb-4">
                  <View className="flex-row items-center gap-3">
                    <View className="w-10 h-10 rounded-full bg-blue-50 items-center justify-center">
                      <Clock size={20} color="#3b82f6" />
                    </View>
                    <View>
                      <Text className="text-base font-bold text-slate-700">Giờ vào (Check-in)</Text>
                      {todayLog.attendance_type === 'remote' && <Text className="text-xs text-orange-500 font-medium mt-0.5">📍 Công tác {todayLog.location_note ? `(${todayLog.location_note})` : ''}</Text>}
                    </View>
                  </View>
                  <Text className="text-lg font-black text-slate-900">
                    {formatTimeShort(todayLog.check_in_time)}
                  </Text>
                </View>

                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center gap-3">
                    <View className="w-10 h-10 rounded-full bg-purple-50 items-center justify-center">
                      <Clock size={20} color="#a855f7" />
                    </View>
                    <Text className="text-base font-bold text-slate-700">Giờ ra (Check-out)</Text>
                  </View>
                  <Text className={`text-lg font-black ${todayLog.check_out_time ? 'text-slate-900' : 'text-slate-400'}`}>
                    {todayLog.check_out_time ? formatTimeShort(todayLog.check_out_time) : '--:--'}
                  </Text>
                </View>

                {Number(todayLog.overtime_hours) > 0 ? (
                  <View className="flex-row items-center justify-between mt-4 border-t border-slate-50 pt-4">
                    <View className="flex-row items-center gap-3">
                      <View className="w-10 h-10 rounded-full bg-orange-50 items-center justify-center">
                        <Clock size={20} color="#f97316" />
                      </View>
                      <Text className="text-base font-bold text-orange-600">🔥 Giờ tăng ca</Text>
                    </View>
                    <Text className="text-lg font-black text-orange-600">
                      {todayLog.overtime_hours} giờ
                    </Text>
                  </View>
                ) : null}
              </View>
            </View>
          ) : null}

          <Modal
            visible={showNoteModal}
            transparent={true}
            animationType="fade"
            onRequestClose={() => setShowNoteModal(false)}
          >
            <View className="flex-1 bg-black/50 justify-center items-center px-6">
              <View className="bg-white w-full rounded-[24px] p-6 items-center">
                <View className="w-16 h-16 bg-orange-100 rounded-full items-center justify-center mb-4">
                  <MapPin size={32} color="#f97316" />
                </View>
                <Text className="text-xl font-black text-slate-800 mb-2">Chấm công Công tác</Text>
                <Text className="text-center text-slate-500 mb-6 px-4">
                  Vui lòng nhập lý do/ghi chú nơi bạn đang đi công tác hoặc gặp khách hàng.
                </Text>

                <TextInput
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-base font-medium text-slate-800 mb-6"
                  placeholder="Ví dụ: Gặp khách hàng A tại Quận 1..."
                  placeholderTextColor="#94a3b8"
                  value={remoteNote}
                  onChangeText={setRemoteNote}
                  multiline
                  numberOfLines={3}
                  textAlignVertical="top"
                />

                <View className="flex-row gap-3 w-full">
                  <TouchableOpacity 
                    className="flex-1 py-4 bg-slate-100 rounded-xl items-center"
                    onPress={() => setShowNoteModal(false)}
                  >
                    <Text className="font-bold text-slate-600">Hủy</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    className="flex-1 py-4 bg-orange-500 rounded-xl items-center"
                    onPress={submitRemoteAttendance}
                  >
                    <Text className="font-bold text-white">Xác nhận</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>

        </View>
      </ScrollView>
    </View>
  );
}
