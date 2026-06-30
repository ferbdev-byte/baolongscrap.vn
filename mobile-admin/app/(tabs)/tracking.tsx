import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, FlatList, RefreshControl, TextInput, TouchableOpacity, ActivityIndicator, Linking } from 'react-native';
import { supabase } from '@/src/lib/supabase';
import { Search, Package, User, FileText, Video, CheckCircle, Clock, ChevronRight, Play, Plus } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

export default function TrackingScreen() {
  const router = useRouter();
  const [trackings, setTrackings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const insets = useSafeAreaInsets();

  const fetchTrackings = async () => {
    try {
      const { data, error } = await supabase
        .from('destruction_tracking')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setTrackings(data || []);
    } catch (error) {
      console.error('Error fetching trackings:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrackings();
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchTrackings();
    setRefreshing(false);
  }, []);

  const updateStatus = async (id: string, currentStatus: string) => {
    const nextStatus = currentStatus === 'received' ? 'processing' : (currentStatus === 'processing' ? 'completed' : currentStatus);
    if (nextStatus === currentStatus) return;

    try {
      setTrackings(trackings.map(t => t.id === id ? { ...t, status: nextStatus } : t));
      
      const { error } = await supabase
        .from('destruction_tracking')
        .update({ status: nextStatus })
        .eq('id', id);

      if (error) fetchTrackings();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const filteredTrackings = trackings.filter((t: any) => 
    t.tracking_code?.toLowerCase().includes(searchQuery.toLowerCase()) || 
    t.client_name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'received':
        return { label: 'Đã nhận yêu cầu', bg: 'bg-blue-50', text: 'text-blue-700', icon: <Clock size={16} color="#1d4ed8" />, btnText: 'Bắt đầu xử lý', btnColor: 'bg-blue-600' };
      case 'processing':
        return { label: 'Đang xử lý', bg: 'bg-orange-50', text: 'text-orange-700', icon: <Package size={16} color="#c2410c" />, btnText: 'Hoàn thành', btnColor: 'bg-orange-600' };
      case 'completed':
        return { label: 'Hoàn thành', bg: 'bg-eco-50', text: 'text-eco-700', icon: <CheckCircle size={16} color="#15803d" />, btnText: 'Đã xong', btnColor: 'bg-slate-200' };
      default:
        return { label: status, bg: 'bg-slate-50', text: 'text-slate-700', icon: <Package size={16} color="#475569" />, btnText: 'Cập nhật', btnColor: 'bg-slate-600' };
    }
  };

  const renderItem = useCallback(({ item }: { item: any }) => {
    const config = getStatusConfig(item.status);
    const d = new Date(item.created_at);
    const date = `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;

    return (
      <View 
        className="bg-white rounded-[28px] mx-6 mb-5 border border-slate-100 overflow-hidden"
        style={{ shadowColor: '#94a3b8', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 4 }}
      >
        <View className="p-5">
          <View className="flex-row justify-between items-center mb-5">
            <View className={`flex-row items-center gap-2 px-3 py-1.5 rounded-full ${config.bg}`}>
              {config.icon}
              <Text className={`text-sm font-bold ${config.text}`}>
                {config.label}
              </Text>
            </View>
            <Text className="text-xs text-slate-400 font-medium">{date}</Text>
          </View>

          <View className="mb-5">
            <Text className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5">Mã tra cứu</Text>
            <Text className="text-3xl font-black text-slate-900 tracking-wider">{item.tracking_code}</Text>
          </View>

          <View className="flex-row items-center gap-3 mb-5 bg-slate-50/50 p-4 rounded-2xl border border-slate-100/50">
            <View className="w-10 h-10 rounded-full bg-white items-center justify-center shadow-sm" style={{ shadowColor: '#cbd5e1', shadowOpacity: 0.2, shadowRadius: 4 }}>
              <User size={18} color="#64748b" />
            </View>
            <View className="flex-1">
              <Text className="text-base font-bold text-slate-800 mb-0.5">{item.client_name}</Text>
              <Text className="text-sm text-slate-500 font-medium">{item.service_type}</Text>
            </View>
          </View>

          {/* Documents Section */}
          <View className="flex-row gap-3 mb-5">
            <TouchableOpacity 
              className={`flex-1 flex-row items-center justify-center gap-2 py-3 rounded-[16px] border ${item.video_url ? 'border-rose-200 bg-rose-50' : 'border-slate-100 bg-slate-50 opacity-50'}`}
              disabled={!item.video_url}
              onPress={() => item.video_url && Linking.openURL(item.video_url)}
            >
              <Play size={18} color={item.video_url ? "#e11d48" : "#94a3b8"} fill={item.video_url ? "#e11d48" : "transparent"} />
              <Text className={`text-sm font-bold ${item.video_url ? 'text-rose-700' : 'text-slate-400'}`}>Xem Video</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              className={`flex-1 flex-row items-center justify-center gap-2 py-3 rounded-[16px] border ${item.certificate_url ? 'border-eco-200 bg-eco-50' : 'border-slate-100 bg-slate-50 opacity-50'}`}
              disabled={!item.certificate_url}
              onPress={() => item.certificate_url && Linking.openURL(item.certificate_url)}
            >
              <FileText size={18} color={item.certificate_url ? "#16a34a" : "#94a3b8"} />
              <Text className={`text-sm font-bold ${item.certificate_url ? 'text-eco-700' : 'text-slate-400'}`}>Chứng nhận</Text>
            </TouchableOpacity>
          </View>

          {/* Action Button */}
          {item.status !== 'completed' && (
            <TouchableOpacity 
              className={`py-4 rounded-[16px] flex-row justify-center items-center gap-2 ${config.btnColor}`}
              style={{ shadowColor: config.btnColor.includes('blue') ? '#2563eb' : (config.btnColor.includes('orange') ? '#ea580c' : '#000'), shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 4 }}
              onPress={() => updateStatus(item.id, item.status)}
            >
              <Text className="text-white font-bold text-lg tracking-wide">{config.btnText}</Text>
              <ChevronRight size={20} color="#ffffff" />
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  }, [updateStatus, trackings]);

  const renderHeader = useCallback(() => (
    <View className="mb-8 z-10">
      {/* Header Dark Mode */}
      <View
        className="pb-10 px-6 rounded-b-[40px] overflow-hidden shadow-lg shadow-slate-900/30 z-10"
        style={{ paddingTop: insets.top + 20 }}
      >
        <LinearGradient colors={['#0f172a', '#020617']} start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }} />
        <Text className="text-sky-400 font-bold text-xs tracking-widest uppercase mb-2 relative z-10">Orders</Text>
        <Text className="text-white text-4xl font-black tracking-tight relative z-10 mb-4">Tiến độ Đơn</Text>
      </View>

      {/* Floating Search Bar */}
      <View className="px-6 -mt-7 z-20">
        <View 
          className="bg-white flex-row items-center px-5 h-14 rounded-[20px] border border-slate-100"
          style={{ shadowColor: '#94a3b8', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 12, elevation: 6 }}
        >
          <Search size={20} color="#64748b" />
          <TextInput
            placeholder="Tìm theo mã hoặc tên..."
            className="flex-1 ml-3 font-medium text-slate-800 text-base h-full"
            placeholderTextColor="#94a3b8"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>
    </View>
  ), [insets.top, searchQuery]);

  return (
    <View className="flex-1 bg-slate-50">
      <FlatList
        data={filteredTrackings}
        keyExtractor={(item) => item.id.toString()}
        ListHeaderComponent={renderHeader}
        renderItem={renderItem}
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#0284c7" />}
        ListEmptyComponent={
          !loading ? (
            <View className="items-center justify-center py-20 px-6">
              <View className="w-24 h-24 rounded-full bg-slate-100 items-center justify-center mb-6">
                <Package size={40} color="#94a3b8" />
              </View>
              <Text className="text-xl font-bold text-slate-700 mb-2">Không có đơn hàng</Text>
              <Text className="text-slate-500 text-center text-base">Chưa có đơn tiêu hủy nào được tạo</Text>
            </View>
          ) : (
            <View className="py-20 items-center justify-center">
              <ActivityIndicator size="large" color="#0284c7" />
            </View>
          )
        }
      />

      {/* Floating Action Button */}
      <TouchableOpacity 
        className="absolute bottom-6 right-6 w-14 h-14 bg-sky-600 rounded-full items-center justify-center shadow-lg shadow-sky-600/40"
        onPress={() => router.push('/(modals)/create-tracking')}
      >
        <Plus size={24} color="white" />
      </TouchableOpacity>
    </View>
  );
}
