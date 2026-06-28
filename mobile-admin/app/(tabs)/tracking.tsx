import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, FlatList, RefreshControl, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { supabase } from '@/src/lib/supabase';
import { Search, Package, User, FileText, Video, CheckCircle, Clock } from 'lucide-react-native';

export default function TrackingScreen() {
  const [trackings, setTrackings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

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

  const filteredTrackings = trackings.filter(t => 
    t.tracking_code?.toLowerCase().includes(searchQuery.toLowerCase()) || 
    t.client_name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusBadge = (status) => {
    switch (status) {
      case 'received':
        return { label: 'Đã nhận yêu cầu', color: 'bg-blue-100 text-blue-700', icon: <Clock size={14} color="#1d4ed8" /> };
      case 'processing':
        return { label: 'Đang xử lý', color: 'bg-orange-100 text-orange-700', icon: <Package size={14} color="#c2410c" /> };
      case 'completed':
        return { label: 'Hoàn thành', color: 'bg-eco-100 text-eco-700', icon: <CheckCircle size={14} color="#15803d" /> };
      default:
        return { label: status, color: 'bg-slate-100 text-slate-700', icon: null };
    }
  };

  const renderItem = ({ item }) => {
    const statusBadge = getStatusBadge(item.status);
    const date = new Date(item.created_at).toLocaleDateString('vi-VN');

    return (
      <View className="bg-white p-4 rounded-2xl mb-4 border border-slate-100 shadow-sm">
        <View className="flex-row justify-between items-start mb-3">
          <View>
            <Text className="text-xs text-slate-500 font-medium mb-1">Mã tra cứu</Text>
            <Text className="text-lg font-bold text-slate-900 font-mono tracking-wider">{item.tracking_code}</Text>
          </View>
          <View className={`flex-row items-center gap-1.5 px-2.5 py-1 rounded-full ${statusBadge.color.split(' ')[0]}`}>
            {statusBadge.icon}
            <Text className={`text-xs font-bold ${statusBadge.color.split(' ')[1]}`}>
              {statusBadge.label}
            </Text>
          </View>
        </View>

        <View className="flex-row items-center gap-2 mb-3">
          <User size={16} color="#64748b" />
          <Text className="text-base font-medium text-slate-700">{item.client_name}</Text>
        </View>

        <View className="flex-row justify-between items-center border-t border-slate-100 pt-3 mt-1">
          <Text className="text-xs text-slate-500">{item.service_type} • {date}</Text>
          <View className="flex-row gap-3">
            {item.video_url && <Video size={18} color="#16a34a" />}
            {item.certificate_url && <FileText size={18} color="#16a34a" />}
          </View>
        </View>
      </View>
    );
  };

  return (
    <View className="flex-1 bg-slate-50">
      <View className="p-4 bg-white border-b border-slate-100 z-10 shadow-sm shadow-slate-100">
        <View className="flex-row items-center bg-slate-100 rounded-xl px-3 py-2.5">
          <Search size={20} color="#94a3b8" />
          <TextInput
            className="flex-1 ml-2 text-base text-slate-900"
            placeholder="Tìm mã tra cứu hoặc tên khách..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCapitalize="none"
          />
        </View>
      </View>

      {loading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#16a34a" />
        </View>
      ) : (
        <FlatList
          data={filteredTrackings}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#16a34a']} />
          }
          ListEmptyComponent={
            <View className="items-center justify-center py-12">
              <Package size={48} color="#cbd5e1" />
              <Text className="text-slate-500 font-medium mt-4 text-center">
                {searchQuery ? 'Không tìm thấy kết quả nào' : 'Chưa có đơn hàng nào'}
              </Text>
            </View>
          }
        />
      )}
    </View>
  );
}
