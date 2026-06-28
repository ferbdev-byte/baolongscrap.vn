import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, RefreshControl, ActivityIndicator } from 'react-native';
import { supabase } from '@/src/lib/supabase';
import { Users, Package, Bell, ChevronRight, CheckCircle, Clock } from 'lucide-react-native';
import { useAuth } from '@/src/providers/AuthProvider';

export default function HomeScreen() {
  const { session } = useAuth();
  const [stats, setStats] = useState({ contacts: 0, tracking: 0 });
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    try {
      // Fetch stats
      const [contactsRes, trackingRes, notifRes] = await Promise.all([
        supabase.from('contacts').select('id', { count: 'exact', head: true }),
        supabase.from('destruction_tracking').select('id', { count: 'exact', head: true }),
        supabase.from('admin_notifications').select('*').order('created_at', { ascending: false }).limit(5)
      ]);

      setStats({
        contacts: contactsRes.count || 0,
        tracking: trackingRes.count || 0
      });
      
      setNotifications(notifRes.data || []);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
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

  const StatCard = ({ title, count, icon, color, bgColor }) => (
    <View className={`flex-1 p-4 rounded-2xl ${bgColor} border border-slate-100 shadow-sm`}>
      <View className="w-10 h-10 rounded-full bg-white items-center justify-center mb-3 shadow-sm shadow-slate-200/50">
        {icon}
      </View>
      <Text className="text-3xl font-bold text-slate-900 mb-1">{count}</Text>
      <Text className="text-sm font-medium text-slate-600">{title}</Text>
    </View>
  );

  return (
    <ScrollView 
      className="flex-1 bg-slate-50"
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#16a34a']} />}
    >
      <View className="px-5 pt-6 pb-2 bg-white border-b border-slate-100">
        <Text className="text-sm font-medium text-slate-500 mb-1">Tổng quan hệ thống</Text>
        <Text className="text-2xl font-bold text-slate-900">Dashboard</Text>
      </View>

      {loading ? (
        <View className="py-20 items-center justify-center">
          <ActivityIndicator size="large" color="#16a34a" />
        </View>
      ) : (
        <View className="p-5">
          <View className="flex-row gap-4 mb-6">
            <StatCard 
              title="Khách liên hệ" 
              count={stats.contacts} 
              icon={<Users size={20} color="#16a34a" />} 
              bgColor="bg-eco-50"
            />
            <StatCard 
              title="Đơn tiêu hủy" 
              count={stats.tracking} 
              icon={<Package size={20} color="#0284c7" />} 
              bgColor="bg-sky-50"
            />
          </View>

          <View className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
            <View className="flex-row items-center justify-between mb-4">
              <View className="flex-row items-center gap-2">
                <Bell size={18} color="#64748b" />
                <Text className="text-base font-bold text-slate-800">Hoạt động gần đây</Text>
              </View>
            </View>

            {notifications.length === 0 ? (
              <View className="py-6 items-center">
                <Text className="text-slate-400">Chưa có thông báo nào</Text>
              </View>
            ) : (
              notifications.map((notif, index) => {
                const date = new Date(notif.created_at).toLocaleDateString('vi-VN', {
                  hour: '2-digit', minute: '2-digit'
                });
                const isContact = notif.type === 'contact';
                
                return (
                  <View 
                    key={notif.id} 
                    className={`py-3 flex-row items-start ${index !== notifications.length - 1 ? 'border-b border-slate-50' : ''}`}
                  >
                    <View className={`w-8 h-8 rounded-full items-center justify-center mt-0.5 mr-3 ${isContact ? 'bg-eco-100' : 'bg-orange-100'}`}>
                      {isContact ? <Users size={14} color="#16a34a" /> : <Package size={14} color="#ea580c" />}
                    </View>
                    <View className="flex-1">
                      <Text className="text-sm font-bold text-slate-800 mb-0.5">{notif.title}</Text>
                      <Text className="text-sm text-slate-600 mb-1">{notif.message}</Text>
                      <Text className="text-xs text-slate-400">{date}</Text>
                    </View>
                  </View>
                );
              })
            )}
          </View>
        </View>
      )}
    </ScrollView>
  );
}
