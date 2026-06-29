import React, { useState, useEffect, useCallback, memo } from 'react';
import { View, Text, FlatList, RefreshControl, ActivityIndicator, TouchableOpacity, Alert, Switch, Platform, Modal, TextInput } from 'react-native';
import { supabase } from '@/src/lib/supabase';
import { Download, Users, Briefcase, FileText, UserCog, ShieldCheck, User } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import * as XLSX from 'xlsx';
// import { Modal } from 'react-native'; // Đã import ở dòng 2
import { Calendar, LocaleConfig } from 'react-native-calendars';

// --- BẮT ĐẦU: MEMOIZED COMPONENTS ĐỂ TỐI ƯU HIỆU NĂNG --- //
const AttendanceLogItem = memo(({ log, formatDisplayDate, formatDisplayTime }: { log: any, formatDisplayDate: any, formatDisplayTime: any }) => {
  const lateMinutes = getLateMinutes(log.check_in_time);
  
  return (
  <View className="bg-white rounded-[20px] p-5 mb-4 border border-slate-100 shadow-sm mx-6">
    <View className="flex-row justify-between items-center mb-3">
      <Text className="font-bold text-slate-800 text-base" numberOfLines={1}>{log.user_email}</Text>
      <Text className="font-medium text-slate-500 text-xs">
        {formatDisplayDate(log.check_in_time)}
      </Text>
    </View>
    
    <View className="flex-row justify-between">
      <View className="flex-1 pr-4">
        <Text className="text-xs font-bold text-slate-400 uppercase">Giờ vào</Text>
        <View className="flex-row items-center">
          <Text className="font-black text-slate-700 text-base">
            {formatDisplayTime(log.check_in_time)}
          </Text>
          {lateMinutes > 0 && (
            <Text className="text-[10px] text-red-500 font-bold ml-2 bg-red-50 px-1.5 py-0.5 rounded overflow-hidden">Trễ {lateMinutes}p</Text>
          )}
        </View>
        {log.attendance_type === 'remote' && log.location_note ? (
          <Text className="text-xs text-orange-500 font-medium mt-1">📍 {log.location_note}</Text>
        ) : null}
      </View>
      <View className="items-end">
        <Text className="text-xs font-bold text-slate-400 uppercase">Giờ ra</Text>
        <Text className="font-black text-slate-700 text-base">
          {log.check_out_time ? formatDisplayTime(log.check_out_time) : '--:--'}
        </Text>
      </View>
    </View>

    {log.overtime_hours > 0 && (
      <View className="mt-3 pt-3 border-t border-slate-50 flex-row justify-between items-center">
        <Text className="text-xs font-bold text-orange-500 uppercase tracking-wider">🔥 Tăng ca</Text>
        <Text className="font-black text-orange-600">{log.overtime_hours} h</Text>
      </View>
    )}
  </View>
  );
});

const UserItem = memo(({ user, handleToggleRole }: { user: any, handleToggleRole: any }) => (
  <View className="bg-white rounded-[20px] p-5 mb-4 border border-slate-100 shadow-sm flex-row items-center justify-between mx-6">
    <View className="flex-row items-center flex-1">
      <View className={`w-12 h-12 rounded-full items-center justify-center mr-4 ${user.role === 'admin' ? 'bg-indigo-100' : 'bg-slate-100'}`}>
        {user.role === 'admin' ? <ShieldCheck size={24} color="#4f46e5" /> : <User size={24} color="#64748b" />}
      </View>
      <View className="flex-1 pr-4">
        <Text className="font-bold text-slate-800 text-base mb-1" numberOfLines={1}>{user.email}</Text>
        <Text className={`text-xs font-bold uppercase tracking-wider ${user.role === 'admin' ? 'text-indigo-600' : 'text-slate-500'}`}>
          {user.role === 'admin' ? 'Admin' : 'Nhân viên'}
        </Text>
      </View>
    </View>
    
    <Switch
      trackColor={{ false: '#cbd5e1', true: '#818cf8' }}
      thumbColor={user.role === 'admin' ? '#4f46e5' : '#f8fafc'}
      ios_backgroundColor="#cbd5e1"
      onValueChange={() => handleToggleRole(user.id, user.role)}
      value={user.role === 'admin'}
    />
  </View>
));
// --- KẾT THÚC: MEMOIZED COMPONENTS --- //

LocaleConfig.locales['vi'] = {
  monthNames: ['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6', 'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12'],
  monthNamesShort: ['Th.1', 'Th.2', 'Th.3', 'Th.4', 'Th.5', 'Th.6', 'Th.7', 'Th.8', 'Th.9', 'Th.10', 'Th.11', 'Th.12'],
  dayNames: ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'],
  dayNamesShort: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'],
  today: 'Hôm nay'
};
LocaleConfig.defaultLocale = 'vi';

const getLocalDateStr = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const getLateMinutes = (checkInIso: string) => {
  if (!checkInIso) return 0;
  const checkIn = new Date(checkInIso);
  const stdCheckin = new Date(checkIn);
  stdCheckin.setHours(7, 30, 0, 0);
  
  if (checkIn > stdCheckin) {
    return Math.floor((checkIn.getTime() - stdCheckin.getTime()) / 60000);
  }
  return 0;
};

export default function AdminScreen() {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<'attendance' | 'users'>('attendance');
  
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [logs, setLogs] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [selectedDate, setSelectedDate] = useState<string | null>(getLocalDateStr(new Date()));
  const [searchQuery, setSearchQuery] = useState('');
  const [isCalendarVisible, setIsCalendarVisible] = useState(false);

  const getLocalDateString = (isoString: string) => {
    if (!isoString) return '';
    const d = new Date(isoString);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const formatDisplayDate = (isoString: string) => {
    if (!isoString) return '';
    const d = new Date(isoString);
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const formatDisplayTime = (isoString: string) => {
    if (!isoString) return '--:--';
    const d = new Date(isoString);
    const hours = String(d.getHours()).padStart(2, '0');
    const minutes = String(d.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  const uniqueDates = React.useMemo(() => {
    return Array.from(new Set(logs.map(log => getLocalDateString(log.check_in_time)).filter(Boolean)))
      .sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
  }, [logs]);

  const markedDates = React.useMemo(() => {
    const marks: any = {};
    uniqueDates.forEach(date => {
      marks[date] = { marked: true, dotColor: '#4f46e5' };
    });
    if (selectedDate) {
      if (marks[selectedDate]) {
        marks[selectedDate] = { ...marks[selectedDate], selected: true, selectedColor: '#4f46e5' };
      } else {
        marks[selectedDate] = { selected: true, selectedColor: '#4f46e5' };
      }
    }
    return marks;
  }, [uniqueDates, selectedDate]);

  const filteredLogs = React.useMemo(() => {
    return logs.filter(log => {
      const matchesDate = selectedDate ? getLocalDateString(log.check_in_time) === selectedDate : true;
      const matchesSearch = searchQuery ? log.user_email.toLowerCase().includes(searchQuery.toLowerCase()) : true;
      return matchesDate && matchesSearch;
    });
  }, [logs, selectedDate, searchQuery]);

  const fetchData = async () => {
    try {
      if (activeTab === 'attendance') {
        const { data, error } = await supabase.rpc('get_admin_attendance_logs');
        if (error) throw error;
        setLogs(data || []);
      } else {
        const { data, error } = await supabase.rpc('get_admin_users_list');
        if (error) throw error;
        setUsers(data || []);
      }
    } catch (error: any) {
      console.error('Error fetching admin data:', error);
      Alert.alert('Lỗi', error.message || 'Không thể lấy dữ liệu.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    fetchData();
  }, [activeTab]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchData();
    setRefreshing(false);
  }, [activeTab]);

  const handleExportExcel = async () => {
    if (filteredLogs.length === 0) {
      Alert.alert('Thông báo', 'Không có dữ liệu để xuất.');
      return;
    }

    try {
      const headers = ['Email Nhân Viên', 'Ngày', 'Giờ Vào', 'Giờ Ra', 'Tăng Ca (Giờ)', 'IP Mạng'];
      const rows = filteredLogs.map(log => {
        const dateStr = formatDisplayDate(log.check_in_time);
        const checkInStr = formatDisplayTime(log.check_in_time);
        const checkOutStr = log.check_out_time ? formatDisplayTime(log.check_out_time) : '';
        return [
          log.user_email,
          dateStr,
          checkInStr,
          checkOutStr,
          log.overtime_hours || 0,
          log.ip_address || ''
        ];
      });

      const worksheet = XLSX.utils.aoa_to_sheet([headers, ...rows]);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Cham_Cong");
      
      const filename = `Bang_Cham_Cong_${new Date().getTime()}.xlsx`;

      if (Platform.OS === 'web') {
        XLSX.writeFile(workbook, filename);
      } else {
        const base64 = XLSX.write(workbook, { type: 'base64' });
        const fileUri = FileSystem.documentDirectory + filename;
        await FileSystem.writeAsStringAsync(fileUri, base64, { encoding: FileSystem.EncodingType.Base64 });

        if (await Sharing.isAvailableAsync()) {
          await Sharing.shareAsync(fileUri, {
            mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            dialogTitle: 'Chia sẻ Bảng chấm công Excel',
            UTI: 'com.microsoft.excel.xls'
          });
        } else {
          Alert.alert('Lỗi', 'Thiết bị không hỗ trợ chia sẻ file.');
        }
      }
    } catch (err) {
      console.error('Export Error:', err);
      Alert.alert('Lỗi', 'Có lỗi xảy ra khi xuất file Excel.');
    }
  };

  const handleToggleRole = async (userId: string, currentRole: string) => {
    const newRole = currentRole === 'admin' ? 'employee' : 'admin';
    const roleName = newRole === 'admin' ? 'Quản trị viên (Admin)' : 'Nhân viên';

    Alert.alert(
      'Xác nhận phân quyền',
      `Bạn muốn cấp quyền ${roleName} cho tài khoản này?`,
      [
        { text: 'Hủy', style: 'cancel' },
        { 
          text: 'Đồng ý', 
          style: 'default',
          onPress: async () => {
            try {
              const { error } = await supabase.rpc('update_user_role', { 
                target_user_id: userId, 
                new_role: newRole 
              });
              if (error) throw error;
              
              Alert.alert('Thành công', 'Đã cập nhật quyền thành công.');
              fetchData();
            } catch (err: any) {
              Alert.alert('Lỗi', err.message || 'Có lỗi xảy ra khi cập nhật quyền.');
            }
          }
        }
      ]
    );
  };

  const renderHeader = () => (
    <View
      className="pb-6 px-6 rounded-b-[40px] overflow-hidden shadow-lg shadow-slate-900/30 mb-6 z-10"
      style={{ paddingTop: insets.top + 20 }}
    >
      <LinearGradient colors={['#1e1b4b', '#312e81']} start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }} />
      <Text className="text-indigo-300 font-bold text-xs tracking-widest uppercase mb-2 relative z-10">Admin Dashboard</Text>
      <Text className="text-white text-4xl font-black tracking-tight relative z-10 mb-6">Quản lý</Text>

      {/* Tabs */}
      <View className="flex-row bg-white/10 p-1 rounded-full relative z-10">
        <TouchableOpacity 
          className={`flex-1 py-2 px-4 rounded-full flex-row items-center justify-center ${activeTab === 'attendance' ? 'bg-white' : ''}`}
          onPress={() => setActiveTab('attendance')}
        >
          <Briefcase size={16} color={activeTab === 'attendance' ? '#312e81' : '#a5b4fc'} />
          <Text className={`ml-2 font-bold ${activeTab === 'attendance' ? 'text-indigo-900' : 'text-indigo-200'}`}>Báo cáo</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          className={`flex-1 py-2 px-4 rounded-full flex-row items-center justify-center ${activeTab === 'users' ? 'bg-white' : ''}`}
          onPress={() => setActiveTab('users')}
        >
          <UserCog size={16} color={activeTab === 'users' ? '#312e81' : '#a5b4fc'} />
          <Text className={`ml-2 font-bold ${activeTab === 'users' ? 'text-indigo-900' : 'text-indigo-200'}`}>Nhân sự</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderListHeader = () => (
    <>
      {renderHeader()}
      <View className="px-6">
        {loading ? (
          <ActivityIndicator size="large" color="#4f46e5" className="mt-10" />
        ) : activeTab === 'attendance' ? (
          <>
            {/* Calendar Strip */}
            <View className="mb-4 flex-row items-center justify-between">
              <TouchableOpacity
                onPress={() => setIsCalendarVisible(true)}
                className="bg-white border border-slate-200 px-5 py-3 rounded-full flex-row items-center flex-1 mr-3 shadow-sm"
              >
                <Text className="text-xl mr-3">📅</Text>
                <Text className="font-bold text-slate-700">
                  {selectedDate ? `Ngày: ${selectedDate.split('-').reverse().join('/')}` : 'Chọn ngày xem báo cáo...'}
                </Text>
              </TouchableOpacity>
              {selectedDate && (
                <TouchableOpacity
                  onPress={() => setSelectedDate(null)}
                  className="bg-slate-100 px-4 py-3 rounded-full border border-slate-200 items-center justify-center"
                >
                  <Text className="font-bold text-slate-500">Bỏ lọc</Text>
                </TouchableOpacity>
              )}
            </View>

            {/* Search Bar */}
            <View className="mb-6">
              <TextInput
                className="bg-white border border-slate-200 rounded-2xl px-5 py-3 text-base text-slate-800 shadow-sm"
                placeholder="Tìm kiếm theo email nhân viên..."
                placeholderTextColor="#94a3b8"
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
            </View>

            {/* Stats Card */}
            <View className="flex-row justify-between gap-4 mb-8">
              <View className="flex-1 bg-white p-5 rounded-[24px] border border-slate-100 shadow-sm items-center">
                <View className="w-12 h-12 rounded-full bg-indigo-50 items-center justify-center mb-3">
                  <Users size={24} color="#4f46e5" />
                </View>
                <Text className="text-3xl font-black text-slate-800">{filteredLogs.length}</Text>
                <Text className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-1 text-center">Lượt chấm công</Text>
              </View>

              <View className="flex-1 bg-white p-5 rounded-[24px] border border-slate-100 shadow-sm items-center">
                <View className="w-12 h-12 rounded-full bg-orange-50 items-center justify-center mb-3">
                  <Text className="text-xl">🔥</Text>
                </View>
                <Text className="text-3xl font-black text-slate-800">
                  {filteredLogs.filter(l => l.overtime_hours > 0).length}
                </Text>
                <Text className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-1 text-center">Tăng ca</Text>
              </View>
            </View>

            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-xl font-black text-slate-800">{selectedDate ? 'Dữ liệu trong ngày' : 'Tất cả dữ liệu'}</Text>
              <TouchableOpacity 
                onPress={handleExportExcel}
                className="bg-green-100 px-4 py-2 rounded-full flex-row items-center"
              >
                <Download size={16} color="#15803d" />
                <Text className="text-green-700 font-bold ml-2 text-xs uppercase tracking-wider">Xuất Excel</Text>
              </TouchableOpacity>
            </View>
          </>
        ) : (
          <Text className="text-xl font-black text-slate-800 mb-4">Danh sách nhân sự</Text>
        )}
      </View>
    </>
  );

  const renderEmptyComponent = () => {
    if (loading) return null;
    return (
      <View className="items-center justify-center mt-10">
        {activeTab === 'attendance' ? (
          <>
            <FileText size={48} color="#cbd5e1" className="mb-4" />
            <Text className="text-slate-500 font-medium">Chưa có dữ liệu chấm công.</Text>
          </>
        ) : (
          <>
            <Users size={48} color="#cbd5e1" className="mb-4" />
            <Text className="text-slate-500 font-medium">Chưa có người dùng nào.</Text>
          </>
        )}
      </View>
    );
  };

  return (
    <View className="flex-1 bg-[#F8FAFC]">
      <FlatList 
        data={loading ? [] : (activeTab === 'attendance' ? filteredLogs : users)}
        keyExtractor={(item, index) => item.id || index.toString()}
        renderItem={({ item }) => 
          activeTab === 'attendance' 
            ? <AttendanceLogItem log={item} formatDisplayDate={formatDisplayDate} formatDisplayTime={formatDisplayTime} />
            : <UserItem user={item} handleToggleRole={handleToggleRole} />
        }
        ListHeaderComponent={renderListHeader}
        ListEmptyComponent={renderEmptyComponent}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#4f46e5']} tintColor={'#ffffff'} />}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={5}
        removeClippedSubviews={Platform.OS === 'android'}
      />

      {/* Calendar Modal */}
      <Modal visible={isCalendarVisible} animationType="fade" transparent={true}>
        <View className="flex-1 justify-end bg-black/50">
          <View className="bg-white rounded-t-[32px] p-6 pb-12 shadow-2xl">
            <View className="flex-row justify-between items-center mb-6">
              <Text className="text-2xl font-black text-slate-800">Chọn ngày</Text>
              <TouchableOpacity onPress={() => setIsCalendarVisible(false)} className="w-8 h-8 bg-slate-100 rounded-full items-center justify-center">
                <Text className="font-bold text-slate-500">✕</Text>
              </TouchableOpacity>
            </View>
            
            <Calendar
              current={selectedDate || undefined}
              markedDates={markedDates}
              onDayPress={(day: any) => {
                setSelectedDate(day.dateString);
                setIsCalendarVisible(false);
              }}
              theme={{
                todayTextColor: '#4f46e5',
                selectedDayBackgroundColor: '#4f46e5',
                arrowColor: '#4f46e5',
                dotColor: '#4f46e5',
                textDayFontWeight: '500',
                textMonthFontWeight: 'bold',
                textDayHeaderFontWeight: 'bold'
              }}
            />
            
            <TouchableOpacity 
              className="mt-6 bg-indigo-50 py-4 rounded-2xl items-center"
              onPress={() => {
                setSelectedDate(null);
                setIsCalendarVisible(false);
              }}
            >
              <Text className="font-bold text-indigo-700">Xem tất cả dữ liệu</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}
