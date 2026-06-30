import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, RefreshControl, ActivityIndicator, TouchableOpacity, Dimensions } from 'react-native';
import { supabase } from '@/src/lib/supabase';
import { Users, Package, Bell, PlusCircle, FileBarChart, Settings, Camera as CameraIcon, MapPin } from 'lucide-react-native';
import { useAuth } from '@/src/providers/AuthProvider';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

const StatCard = React.memo(({ title, count, icon, colors, shadowColor }: { title: string, count: number, icon: any, colors: readonly [string, string, ...string[]], shadowColor: string }) => (
  <View className="flex-1 rounded-[28px] overflow-hidden" style={{ shadowColor: shadowColor, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.3, shadowRadius: 12, elevation: 8, minHeight: 180 }}>
    <LinearGradient colors={colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }} />
    
    {/* Background Icon Watermark */}
    <View className="absolute -right-4 -bottom-4 opacity-20">
      {React.cloneElement(icon, { size: 100, color: '#ffffff' })}
    </View>

    <View className="p-6 flex-1 justify-between">
      <View className="w-12 h-12 rounded-2xl bg-white/20 items-center justify-center backdrop-blur-md border border-white/30">
        {React.cloneElement(icon, { size: 24, color: '#ffffff' })}
      </View>
      <View className="mt-4">
        <Text className="text-5xl font-black text-white tracking-tighter shadow-sm">{count}</Text>
        <Text className="text-sm font-bold text-white/90 mt-1">{title}</Text>
      </View>
    </View>
  </View>
));

export default function HomeScreen() {
  const { session, userRole } = useAuth();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [stats, setStats] = useState({ contacts: 0, tracking: 0 });
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    try {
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

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Chào buổi sáng ☀️';
    if (hour < 18) return 'Chào buổi chiều 🌤️';
    return 'Buổi tối vui vẻ 🌙';
  };

  return (
    <View className="flex-1 bg-[#F8FAFC]">
      <ScrollView 
        className="flex-1"
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#16a34a']} tintColor={'#ffffff'} />}
      >
        {/* Header Section */}
        <View
          className="pb-8 px-6 rounded-b-[40px] overflow-hidden shadow-lg shadow-slate-900/30 z-10"
          style={{ paddingTop: insets.top + 20 }}
        >
          <LinearGradient colors={['#0f172a', '#020617']} start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }} />
          <Text className="text-emerald-400 font-bold text-xs tracking-widest uppercase mb-2 relative z-10">{getGreeting()}</Text>
          <Text className="text-white text-4xl font-black tracking-tight relative z-10 mb-2">Dashboard</Text>
        </View>

        <View className="px-6 pt-6 pb-24">
          {loading ? (
            <View className="py-20 items-center justify-center">
              <ActivityIndicator size="large" color="#16a34a" />
            </View>
          ) : (
            <>
              {userRole === 'admin' ? (
                <>
                  {/* Stat Cards */}
                  <View className="flex-row gap-4 mb-10 h-[180px]">
                    <StatCard 
                      title="Khách liên hệ" 
                      count={stats.contacts} 
                      icon={<Users />} 
                      colors={['#10b981', '#059669']}
                      shadowColor="#059669"
                    />
                    <StatCard 
                      title="Đơn tiêu hủy" 
                      count={stats.tracking} 
                      icon={<Package />} 
                      colors={['#3b82f6', '#2563eb']}
                      shadowColor="#2563eb"
                    />
                  </View>

                  {/* Quick Actions */}
                  <View className="mb-10">
                    <Text className="text-xl font-black text-slate-800 mb-4 px-1">Thao tác nhanh</Text>
                    <View className="flex-row gap-4">
                      <TouchableOpacity 
                        className="flex-1 bg-white rounded-3xl p-5 border border-slate-100 items-center"
                        style={{ shadowColor: '#94a3b8', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 4 }}
                        onPress={() => router.push('/(modals)/create-tracking')}
                      >
                        <View className="w-14 h-14 rounded-full bg-indigo-50 items-center justify-center mb-3">
                          <PlusCircle size={28} color="#4f46e5" />
                        </View>
                        <Text className="font-bold text-slate-700 text-center">Tạo mã mới</Text>
                      </TouchableOpacity>

                      <TouchableOpacity 
                        className="flex-1 bg-white rounded-3xl p-5 border border-slate-100 items-center"
                        style={{ shadowColor: '#94a3b8', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 4 }}
                        onPress={() => alert('Tính năng Báo cáo đang được phát triển!')}
                      >
                        <View className="w-14 h-14 rounded-full bg-orange-50 items-center justify-center mb-3">
                          <FileBarChart size={28} color="#ea580c" />
                        </View>
                        <Text className="font-bold text-slate-700 text-center">Báo cáo</Text>
                      </TouchableOpacity>
                    </View>
                  </View>

                  {/* Recent Activity */}
                  <View className="mb-4">
                    <Text className="text-xl font-black text-slate-800 mb-4 px-1">Hoạt động mới</Text>
                    <View className="bg-white rounded-[32px] p-2 border border-slate-100" style={{ shadowColor: '#94a3b8', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 5 }}>
                      {notifications.length === 0 ? (
                        <View className="py-12 items-center">
                          <View className="w-16 h-16 rounded-full bg-slate-50 items-center justify-center mb-4">
                            <Bell size={28} color="#cbd5e1" />
                          </View>
                          <Text className="text-slate-400 font-medium text-base">Chưa có thông báo nào</Text>
                        </View>
                      ) : (
                        notifications.map((notif, index) => {
                          const d = new Date(notif.created_at);
                          const date = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')} ${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
                          const isContact = notif.type === 'contact';
                          
                          return (
                            <View 
                              key={notif.id} 
                              className={`p-4 flex-row items-center ${index !== notifications.length - 1 ? 'border-b border-slate-50' : ''}`}
                            >
                              <View className={`w-12 h-12 rounded-[18px] items-center justify-center mr-4 ${isContact ? 'bg-emerald-50' : 'bg-blue-50'}`}>
                                {isContact ? <Users size={22} color="#10b981" /> : <Package size={22} color="#3b82f6" />}
                              </View>
                              <View className="flex-1 justify-center">
                                <Text className="text-base font-bold text-slate-800 mb-0.5">{notif.title}</Text>
                                <Text className="text-sm font-medium text-slate-500 mb-1 leading-5" numberOfLines={2}>{notif.message}</Text>
                                <Text className="text-xs font-bold text-slate-400">{date}</Text>
                              </View>
                            </View>
                          );
                        })
                      )}
                    </View>
                  </View>
                </>
              ) : (
                <View className="items-center justify-center mt-10">
                  <View className="w-24 h-24 bg-blue-50 rounded-full items-center justify-center mb-6">
                    <Users size={48} color="#3b82f6" />
                  </View>
                  <Text className="text-xl font-black text-slate-800 text-center mb-2">Xin chào nhân viên!</Text>
                  <Text className="text-base text-slate-500 text-center px-4">
                    Vui lòng chọn mục Chấm công bên dưới để bắt đầu ngày làm việc của bạn.
                  </Text>
                  
                  <TouchableOpacity 
                    className="mt-8 bg-emerald-500 w-full rounded-3xl overflow-hidden"
                    style={{ shadowColor: '#10b981', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.4, shadowRadius: 16, elevation: 8 }}
                    onPress={() => router.push('/camera-attendance')}
                  >
                    <LinearGradient colors={['#10b981', '#059669']} className="p-8 items-center justify-center relative">
                      <View className="absolute right-[-20] top-[-20] opacity-20">
                        <CameraIcon size={120} color="#ffffff" />
                      </View>
                      <View className="w-20 h-20 bg-white rounded-full items-center justify-center mb-4 shadow-lg">
                        <CameraIcon size={40} color="#10b981" />
                      </View>
                      <Text className="text-white font-black text-2xl mb-1 text-center">CHỤP ẢNH</Text>
                      <Text className="text-white font-black text-2xl mb-2 text-center">CHẤM CÔNG</Text>
                      <View className="bg-emerald-800/30 px-4 py-2 rounded-full mt-2 flex-row items-center">
                        <MapPin size={16} color="#ffffff" />
                        <Text className="text-white font-medium text-sm ml-2">Đã kèm GPS</Text>
                      </View>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              )}
            </>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
