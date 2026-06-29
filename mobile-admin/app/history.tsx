import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { supabase } from '@/src/lib/supabase';
import { useAuth } from '@/src/providers/AuthProvider';
import { ChevronLeft, Calendar, Clock, AlertCircle } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';

export default function HistoryScreen() {
  const { user } = useAuth();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ totalDays: 0, totalOvertime: 0 });

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    if (!user) return;
    try {
      setLoading(true);
      const now = new Date();
      const firstDay = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
      const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59).toISOString();

      const { data, error } = await supabase
        .from('attendance_logs')
        .select('*')
        .eq('user_id', user.id)
        .gte('created_at', firstDay)
        .lte('created_at', lastDay)
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      const records = data || [];
      setLogs(records);

      // Calculate stats
      let totalOvertime = 0;
      records.forEach(r => {
        if (r.overtime_hours) totalOvertime += r.overtime_hours;
      });

      setStats({
        totalDays: records.length,
        totalOvertime: parseFloat(totalOvertime.toFixed(2))
      });

    } catch (error) {
      console.log('Error fetching history:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (isoString?: string) => {
    if (!isoString) return '--:--';
    return format(new Date(isoString), 'HH:mm');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'on_time': return 'text-eco-600 bg-eco-50';
      case 'late': return 'text-amber-600 bg-amber-50';
      case 'absent': return 'text-rose-600 bg-rose-50';
      default: return 'text-slate-600 bg-slate-50';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'on_time': return 'Đúng giờ';
      case 'late': return 'Đi trễ';
      case 'absent': return 'Vắng mặt';
      default: return 'Không xác định';
    }
  };

  return (
    <View className="flex-1 bg-slate-50" style={{ paddingTop: insets.top }}>
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 py-4 bg-white border-b border-slate-100">
        <TouchableOpacity 
          onPress={() => router.back()}
          className="w-10 h-10 items-center justify-center rounded-full bg-slate-50"
        >
          <ChevronLeft size={24} color="#0f172a" />
        </TouchableOpacity>
        <Text className="text-lg font-bold text-slate-900">Lịch sử chấm công</Text>
        <View className="w-10 h-10" />
      </View>

      <ScrollView className="flex-1 px-4 pt-4" contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Stats Summary */}
        <View className="bg-white rounded-2xl p-5 mb-6 border border-slate-100 shadow-sm shadow-slate-200/50">
          <Text className="text-base font-bold text-slate-800 mb-4">
            Tháng {format(new Date(), 'MM/yyyy')}
          </Text>
          <View className="flex-row justify-between">
            <View className="flex-1 bg-eco-50 rounded-xl p-4 mr-2">
              <View className="flex-row items-center mb-2">
                <Calendar size={18} color="#16a34a" />
                <Text className="text-xs font-bold text-eco-700 ml-1.5">NGÀY CÔNG</Text>
              </View>
              <Text className="text-2xl font-black text-eco-700">{stats.totalDays}</Text>
            </View>
            <View className="flex-1 bg-indigo-50 rounded-xl p-4 ml-2">
              <View className="flex-row items-center mb-2">
                <Clock size={18} color="#4f46e5" />
                <Text className="text-xs font-bold text-indigo-700 ml-1.5">TĂNG CA (GIỜ)</Text>
              </View>
              <Text className="text-2xl font-black text-indigo-700">{stats.totalOvertime}</Text>
            </View>
          </View>
        </View>

        {/* List of Logs */}
        <Text className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3 ml-1">Chi tiết từng ngày</Text>
        
        {loading ? (
          <ActivityIndicator size="large" color="#16a34a" className="mt-10" />
        ) : logs.length === 0 ? (
          <View className="items-center justify-center mt-10">
            <Text className="text-slate-500 text-center">Chưa có dữ liệu chấm công tháng này</Text>
          </View>
        ) : (
          <View className="space-y-3">
            {logs.map((log) => {
               // Calculate late minutes if any
               let lateText = null;
               if (log.check_in_time) {
                 const checkInDate = new Date(log.check_in_time);
                 const stdCheckinDate = new Date(checkInDate);
                 stdCheckinDate.setHours(7, 30, 0, 0);
                 if (checkInDate > stdCheckinDate) {
                   const diffMs = checkInDate.getTime() - stdCheckinDate.getTime();
                   const diffMins = Math.floor(diffMs / 60000);
                   if (diffMins > 0) lateText = `Trễ ${diffMins}p`;
                 }
               }

               return (
                <View key={log.id} className="bg-white rounded-xl p-4 border border-slate-100 flex-row items-center shadow-sm shadow-slate-100/50">
                  <View className="w-14 h-14 bg-slate-50 rounded-xl items-center justify-center mr-4">
                    <Text className="text-xs font-bold text-slate-500">{format(new Date(log.created_at), 'EE', { locale: vi }).toUpperCase()}</Text>
                    <Text className="text-lg font-black text-slate-800">{format(new Date(log.created_at), 'dd')}</Text>
                  </View>
                  
                  <View className="flex-1">
                    <View className="flex-row items-center justify-between mb-1.5">
                      <View className="flex-row items-center">
                        <Text className="text-base font-bold text-slate-800">
                          {formatTime(log.check_in_time)} - {formatTime(log.check_out_time)}
                        </Text>
                      </View>
                      <View className={`px-2 py-1 rounded-md ${getStatusColor(log.status)}`}>
                        <Text className={`text-[10px] font-bold`}>{getStatusText(log.status)}</Text>
                      </View>
                    </View>
                    
                    <View className="flex-row items-center">
                      {lateText && (
                        <View className="flex-row items-center bg-rose-50 px-2 py-1 rounded mr-2">
                          <AlertCircle size={10} color="#e11d48" />
                          <Text className="text-[10px] font-bold text-rose-600 ml-1">{lateText}</Text>
                        </View>
                      )}
                      {log.overtime_hours > 0 && (
                        <View className="flex-row items-center bg-indigo-50 px-2 py-1 rounded">
                          <Text className="text-[10px] font-bold text-indigo-600">TC: +{log.overtime_hours}h</Text>
                        </View>
                      )}
                      {(!lateText && (!log.overtime_hours || log.overtime_hours <= 0)) && (
                        <Text className="text-xs text-slate-400 font-medium">Hợp lệ</Text>
                      )}
                    </View>
                  </View>
                </View>
               );
            })}
          </View>
        )}
      </ScrollView>
    </View>
  );
}
