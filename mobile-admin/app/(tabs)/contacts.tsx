import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, FlatList, RefreshControl, TouchableOpacity, ActivityIndicator } from 'react-native';
import { supabase } from '@/src/lib/supabase';
import { Mail, Phone, Clock, Search, ChevronRight, Check } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ContactsScreen() {
  const [contacts, setContacts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const insets = useSafeAreaInsets();

  const fetchContacts = async () => {
    try {
      const { data, error } = await supabase
        .from('contacts')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setContacts(data || []);
    } catch (error) {
      console.error('Error fetching contacts:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchContacts();
    setRefreshing(false);
  }, []);

  const markAsRead = async (id: string, currentStatus: string) => {
    if (currentStatus !== 'new') return;
    
    try {
      setContacts(contacts.map(c => c.id === id ? { ...c, status: 'read' } : c));
      
      const { error } = await supabase
        .from('contacts')
        .update({ status: 'read' })
        .eq('id', id);
        
      if (error) {
        fetchContacts();
      }
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const getInitials = (name: string) => {
    return name ? name.charAt(0).toUpperCase() : '?';
  };

  const getAvatarColor = (name: string) => {
    const colors = ['bg-indigo-500', 'bg-rose-500', 'bg-amber-500', 'bg-emerald-500', 'bg-cyan-500', 'bg-violet-500'];
    const index = name ? name.charCodeAt(0) % colors.length : 0;
    return colors[index];
  };

  const renderItem = ({ item }: { item: any }) => {
    const isNew = item.status === 'new';
    const date = new Date(item.created_at);
    const timeString = `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
    const dateString = `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(2, '0')}`;

    return (
      <TouchableOpacity 
        className={`bg-white p-5 mx-6 mb-4 rounded-[28px] flex-row border ${isNew ? 'border-emerald-200' : 'border-slate-100'}`}
        style={{ shadowColor: isNew ? '#10b981' : '#94a3b8', shadowOffset: { width: 0, height: 4 }, shadowOpacity: isNew ? 0.2 : 0.08, shadowRadius: 12, elevation: 4 }}
        onPress={() => markAsRead(item.id, item.status)}
      >
        <View className={`w-14 h-14 rounded-[20px] items-center justify-center mr-4 ${getAvatarColor(item.name)}`}>
          <Text className="text-white text-xl font-bold">{getInitials(item.name)}</Text>
        </View>

        <View className="flex-1">
          <View className="flex-row justify-between items-center mb-1.5">
            <Text className={`text-lg flex-1 mr-2 ${isNew ? 'font-black text-slate-900' : 'font-bold text-slate-700'}`} numberOfLines={1}>
              {item.name}
            </Text>
            <View className="items-end">
              <Text className={`text-xs ${isNew ? 'text-emerald-600 font-bold' : 'text-slate-400 font-medium'}`}>
                {timeString}
              </Text>
            </View>
          </View>

          <View className="flex-row items-center gap-2 mb-3">
            <View className={`px-2.5 py-1 rounded-lg ${isNew ? 'bg-emerald-100' : 'bg-slate-100'}`}>
              <Text className={`text-[10px] font-bold uppercase tracking-wider ${isNew ? 'text-emerald-700' : 'text-slate-500'}`}>
                {item.service || 'Khác'}
              </Text>
            </View>
            <Text className="text-xs text-slate-400 font-bold">{dateString}</Text>
          </View>

          <Text className={`text-sm leading-5 mb-4 ${isNew ? 'text-slate-800 font-medium' : 'text-slate-500'}`} numberOfLines={2}>
            {item.message}
          </Text>

          <View className="flex-row items-center justify-between pt-3 border-t border-slate-50">
            <View className="flex-row items-center gap-4">
              <View className="flex-row items-center gap-1.5">
                <Phone size={14} color="#64748b" />
                <Text className="text-xs text-slate-500 font-bold">{item.phone || 'N/A'}</Text>
              </View>
              <View className="flex-row items-center gap-1.5 flex-1 pr-2">
                <Mail size={14} color="#64748b" />
                <Text className="text-xs text-slate-500 font-medium" numberOfLines={1}>{item.email}</Text>
              </View>
            </View>
            {isNew ? (
              <View className="w-8 h-8 rounded-full bg-emerald-50 items-center justify-center">
                <View className="w-3 h-3 rounded-full bg-emerald-500" />
              </View>
            ) : (
              <View className="w-8 h-8 rounded-full bg-slate-50 items-center justify-center">
                <Check size={16} color="#94a3b8" />
              </View>
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const renderHeader = () => (
    <View
      className="pb-10 px-6 rounded-b-[40px] overflow-hidden shadow-lg shadow-slate-900/30 mb-8 z-10"
      style={{ paddingTop: insets.top + 20 }}
    >
      <LinearGradient colors={['#0f172a', '#020617']} start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }} />
      <Text className="text-emerald-400 font-bold text-xs tracking-widest uppercase mb-2 relative z-10">Inbox</Text>
      <Text className="text-white text-4xl font-black tracking-tight relative z-10 mb-4">Hộp thư đến</Text>
    </View>
  );

  return (
    <View className="flex-1 bg-slate-50">
      {loading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#16a34a" />
        </View>
      ) : (
        <FlatList
          data={contacts}
          keyExtractor={(item) => item.id.toString()}
          ListHeaderComponent={renderHeader}
          renderItem={renderItem}
          className="flex-1"
          contentContainerStyle={{ paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#16a34a" />}
          ListEmptyComponent={
            <View className="items-center justify-center py-20 px-6">
              <View className="w-24 h-24 rounded-full bg-slate-100 items-center justify-center mb-6">
                <Mail size={40} color="#94a3b8" />
              </View>
              <Text className="text-xl font-bold text-slate-700 mb-2">Chưa có liên hệ nào</Text>
              <Text className="text-slate-500 text-center text-base">Khi khách hàng gửi liên hệ từ website, chúng sẽ xuất hiện tại đây.</Text>
            </View>
          }
        />
      )}
    </View>
  );
}
