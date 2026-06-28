import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, FlatList, RefreshControl, TouchableOpacity, ActivityIndicator } from 'react-native';
import { supabase } from '@/src/lib/supabase';
import { Mail, Phone, Calendar, User, CheckCircle } from 'lucide-react-native';

export default function ContactsScreen() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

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

  const markAsRead = async (id, currentStatus) => {
    if (currentStatus !== 'new') return;
    
    try {
      // Optimistic update
      setContacts(contacts.map(c => c.id === id ? { ...c, status: 'read' } : c));
      
      const { error } = await supabase
        .from('contacts')
        .update({ status: 'read' })
        .eq('id', id);
        
      if (error) {
        // Revert on error
        fetchContacts();
      }
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const renderItem = ({ item }) => {
    const isNew = item.status === 'new';
    const date = new Date(item.created_at).toLocaleDateString('vi-VN', {
      day: '2-digit', month: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });

    return (
      <TouchableOpacity 
        className={`bg-white p-4 rounded-2xl mb-4 border ${isNew ? 'border-eco-500 shadow-sm shadow-eco-500/20' : 'border-slate-100 shadow-sm'}`}
        onPress={() => markAsRead(item.id, item.status)}
      >
        <View className="flex-row justify-between items-start mb-3">
          <View className="flex-1">
            <View className="flex-row items-center gap-2 mb-1">
              <User size={16} color="#64748b" />
              <Text className={`text-base ${isNew ? 'font-bold text-slate-900' : 'font-medium text-slate-700'}`}>
                {item.name}
              </Text>
            </View>
            <View className="flex-row items-center gap-2">
              <Mail size={14} color="#94a3b8" />
              <Text className="text-sm text-slate-500">{item.email}</Text>
            </View>
          </View>
          {isNew ? (
            <View className="bg-eco-100 px-2.5 py-1 rounded-full">
              <Text className="text-xs font-bold text-eco-700">Mới</Text>
            </View>
          ) : (
            <CheckCircle size={20} color="#cbd5e1" />
          )}
        </View>

        <View className="bg-slate-50 p-3 rounded-xl mb-3">
          <Text className={`text-sm ${isNew ? 'text-slate-800 font-medium' : 'text-slate-600'}`}>
            "{item.message}"
          </Text>
        </View>

        <View className="flex-row items-center justify-between mt-1">
          <View className="flex-row items-center gap-1.5">
            <Phone size={14} color="#64748b" />
            <Text className="text-xs font-medium text-slate-600">{item.phone || 'Không có'}</Text>
          </View>
          <View className="flex-row items-center gap-1.5">
            <Calendar size={14} color="#94a3b8" />
            <Text className="text-xs text-slate-400">{date}</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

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
          renderItem={renderItem}
          contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#16a34a']} />
          }
          ListEmptyComponent={
            <View className="items-center justify-center py-12">
              <Mail size={48} color="#cbd5e1" />
              <Text className="text-slate-500 font-medium mt-4 text-center">Chưa có liên hệ nào</Text>
            </View>
          }
        />
      )}
    </View>
  );
}
