import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, FlatList, ActivityIndicator, Alert, Platform } from 'react-native';
import { supabase } from '@/src/lib/supabase';
import { useAuth } from '@/src/providers/AuthProvider';
import { ChevronLeft, Calendar as CalendarIcon, FileText, Send, Clock, CheckCircle, XCircle } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Calendar, LocaleConfig } from 'react-native-calendars';
import { format } from 'date-fns';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function LeaveRequestScreen() {
  const { user } = useAuth();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [requests, setRequests] = useState<any[]>([]);
  const [showCalendar, setShowCalendar] = useState<'start' | 'end' | null>(null);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    if (!user) return;
    try {
      setFetching(true);
      const { data, error } = await supabase
        .from('leave_requests')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
        
      if (error) {
        if (error.code === '42P01') {
          console.log('Table leave_requests does not exist yet.');
        } else {
          throw error;
        }
      } else {
        setRequests(data || []);
      }
    } catch (error) {
      console.log('Error fetching leave requests:', error);
    } finally {
      setFetching(false);
    }
  };

  const handleSubmit = async () => {
    if (!startDate || !endDate || !reason.trim()) {
      Alert.alert('Lỗi', 'Vui lòng chọn ngày và nhập lý do xin nghỉ.');
      return;
    }
    if (new Date(startDate) > new Date(endDate)) {
      Alert.alert('Lỗi', 'Ngày bắt đầu không được lớn hơn ngày kết thúc.');
      return;
    }

    try {
      setLoading(true);
      const { error } = await supabase.from('leave_requests').insert([
        {
          user_id: user?.id,
          start_date: startDate,
          end_date: endDate,
          reason: reason.trim(),
          status: 'pending'
        }
      ]);

      if (error) throw error;
      
      // Notify admins
      try {
        const apiUrl = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000';
        // The push endpoint requires a signed-in user
        const { data: { session } } = await supabase.auth.getSession();
        await fetch(`${apiUrl}/api/notifications/send`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${session?.access_token ?? ''}`,
          },
          body: JSON.stringify({
            target: 'admins',
            title: 'Có đơn xin nghỉ mới',
            message: `Nhân viên vừa gửi một đơn xin nghỉ phép từ ${format(new Date(startDate), 'dd/MM/yyyy')}.`,
            data: { type: 'new_leave' }
          })
        });
      } catch (pushErr) {
        console.log('Failed to notify admins:', pushErr);
      }
      
      Alert.alert('Thành công', 'Đã gửi đơn xin nghỉ chờ duyệt.');
      setStartDate('');
      setEndDate('');
      setReason('');
      fetchRequests();
    } catch (error: any) {
      console.log('Submit leave error:', error);
      Alert.alert('Lỗi', 'Không thể gửi đơn xin nghỉ. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  const renderStatus = (status: string) => {
    switch(status) {
      case 'approved':
        return (
          <View className="flex-row items-center bg-eco-50 px-2 py-1 rounded-md border border-eco-200">
            <CheckCircle size={12} color="#16a34a" />
            <Text className="text-eco-600 text-[10px] font-bold ml-1">Đã duyệt</Text>
          </View>
        );
      case 'rejected':
        return (
          <View className="flex-row items-center bg-rose-50 px-2 py-1 rounded-md border border-rose-200">
            <XCircle size={12} color="#e11d48" />
            <Text className="text-rose-600 text-[10px] font-bold ml-1">Từ chối</Text>
          </View>
        );
      default:
        return (
          <View className="flex-row items-center bg-amber-50 px-2 py-1 rounded-md border border-amber-200">
            <Clock size={12} color="#d97706" />
            <Text className="text-amber-600 text-[10px] font-bold ml-1">Chờ duyệt</Text>
          </View>
        );
    }
  };

  return (
    <View className="flex-1 bg-slate-50" style={{ paddingTop: insets.top }}>
      <View className="flex-row items-center justify-between px-4 py-4 bg-white border-b border-slate-100">
        <TouchableOpacity 
          onPress={() => router.back()}
          className="w-10 h-10 items-center justify-center rounded-full bg-slate-50"
        >
          <ChevronLeft size={24} color="#0f172a" />
        </TouchableOpacity>
        <Text className="text-lg font-bold text-slate-900">Đơn xin nghỉ phép</Text>
        <View className="w-10 h-10" />
      </View>

      <FlatList
        className="flex-1 px-4 pt-4"
        showsVerticalScrollIndicator={false}
        data={requests}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 40 }}
        ListHeaderComponent={
          <>
            <View className="bg-white rounded-2xl p-5 mb-6 border border-slate-100 shadow-sm shadow-slate-200/50">
              <Text className="text-base font-bold text-slate-800 mb-4">Tạo đơn xin nghỉ</Text>
              
              <View className="flex-row gap-3 mb-4">
                <TouchableOpacity 
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-xl p-3 flex-row items-center justify-between"
                  onPress={() => setShowCalendar(showCalendar === 'start' ? null : 'start')}
                >
                  <View>
                    <Text className="text-xs text-slate-500 font-medium mb-1">Từ ngày</Text>
                    <Text className="text-sm font-bold text-slate-800">{startDate ? format(new Date(startDate), 'dd/MM/yyyy') : 'Chọn ngày'}</Text>
                  </View>
                  <CalendarIcon size={18} color="#64748b" />
                </TouchableOpacity>

                <TouchableOpacity 
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-xl p-3 flex-row items-center justify-between"
                  onPress={() => setShowCalendar(showCalendar === 'end' ? null : 'end')}
                >
                  <View>
                    <Text className="text-xs text-slate-500 font-medium mb-1">Đến ngày</Text>
                    <Text className="text-sm font-bold text-slate-800">{endDate ? format(new Date(endDate), 'dd/MM/yyyy') : 'Chọn ngày'}</Text>
                  </View>
                  <CalendarIcon size={18} color="#64748b" />
                </TouchableOpacity>
              </View>

              {showCalendar && Platform.OS !== 'web' && (
                <DateTimePicker
                  value={showCalendar === 'start' && startDate ? new Date(startDate) : showCalendar === 'end' && endDate ? new Date(endDate) : new Date()}
                  mode="date"
                  display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                  onChange={(event, selectedDate) => {
                    setShowCalendar(null);
                    if (event.type === 'set' && selectedDate) {
                      const dateString = format(selectedDate, 'yyyy-MM-dd');
                      if (showCalendar === 'start') setStartDate(dateString);
                      if (showCalendar === 'end') setEndDate(dateString);
                    }
                  }}
                />
              )}

              {showCalendar && Platform.OS === 'web' && (
                <View className="mb-4 bg-slate-50 rounded-xl overflow-hidden border border-slate-200">
                  <Calendar
                    onDayPress={(day: any) => {
                      if (showCalendar === 'start') setStartDate(day.dateString);
                      if (showCalendar === 'end') setEndDate(day.dateString);
                      setShowCalendar(null);
                    }}
                    theme={{
                      todayTextColor: '#3b82f6',
                      arrowColor: '#16a34a',
                    }}
                  />
                </View>
              )}

              <View className="mb-6">
                <Text className="text-xs text-slate-500 font-medium mb-2 ml-1">Lý do xin nghỉ</Text>
                <View className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex-row items-start">
                  <FileText size={18} color="#64748b" className="mt-1 mr-2" />
                  <TextInput
                    className="flex-1 text-slate-800 font-medium h-20"
                    placeholder="Nhập lý do chi tiết..."
                    placeholderTextColor="#94a3b8"
                    multiline
                    textAlignVertical="top"
                    value={reason}
                    onChangeText={setReason}
                  />
                </View>
              </View>

              <TouchableOpacity
                className={`w-full py-4 rounded-xl flex-row items-center justify-center ${loading ? 'bg-slate-400' : 'bg-blue-600'}`}
                onPress={handleSubmit}
                disabled={loading}
              >
                {loading ? <ActivityIndicator color="#fff" /> : (
                  <>
                    <Send size={18} color="#ffffff" className="mr-2" />
                    <Text className="text-white font-bold text-base">GỬI ĐƠN</Text>
                  </>
                )}
              </TouchableOpacity>
            </View>

            <Text className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3 ml-1">Lịch sử xin nghỉ</Text>
          </>
        }
        ListEmptyComponent={
          fetching ? (
            <ActivityIndicator size="large" color="#3b82f6" className="mt-4" />
          ) : (
            <View className="bg-white rounded-2xl p-6 border border-slate-100 items-center justify-center mb-10 shadow-sm shadow-slate-200/50">
              <Text className="text-slate-500 font-medium text-center">Bạn chưa gửi đơn xin nghỉ nào.</Text>
            </View>
          )
        }
        renderItem={({ item: req }) => (
          <View className="bg-white rounded-2xl p-4 mb-3 border border-slate-100 shadow-sm shadow-slate-200/50">
            <View className="flex-row items-start justify-between mb-2">
              <View>
                <Text className="text-sm font-bold text-slate-800 mb-1">
                  {format(new Date(req.start_date), 'dd/MM/yyyy')} 
                  {req.start_date !== req.end_date ? ` - ${format(new Date(req.end_date), 'dd/MM/yyyy')}` : ''}
                </Text>
                <Text className="text-xs text-slate-400 font-medium">Gửi ngày: {format(new Date(req.created_at), 'dd/MM/yyyy HH:mm')}</Text>
              </View>
              {renderStatus(req.status)}
            </View>
            <View className="bg-slate-50 rounded-lg p-3 border border-slate-100 mt-2">
              <Text className="text-sm text-slate-700 italic">"{req.reason}"</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}
