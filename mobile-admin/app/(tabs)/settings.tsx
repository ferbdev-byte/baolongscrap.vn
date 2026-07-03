import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert, Platform } from 'react-native';
import { useAuth } from '@/src/providers/AuthProvider';
import { supabase } from '@/src/lib/supabase';
import { LogOut, User, Settings as SettingsIcon, Shield, Bell, ChevronRight } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

export default function SettingsScreen() {
  const { user, userRole, logout } = useAuth();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const handleLogout = async () => {
    if (Platform.OS === 'web') {
      const confirm = window.confirm('Bạn có chắc chắn muốn đăng xuất?');
      if (confirm) {
        await logout();
      }
    } else {
      Alert.alert('Đăng xuất', 'Bạn có chắc chắn muốn đăng xuất?', [
        { text: 'Hủy', style: 'cancel' },
        { 
          text: 'Đăng xuất', 
          style: 'destructive',
          onPress: async () => {
            await logout();
          }
        }
      ]);
    }
  };

  const SettingItem = ({ icon, title, subtitle, color, isLast, onPress }: { icon: any, title: any, subtitle: any, color: any, isLast?: any, onPress?: any }) => (
    <TouchableOpacity 
      className={`flex-row items-center p-4 bg-white ${!isLast ? 'border-b border-slate-50' : ''}`}
      onPress={onPress}
      disabled={!onPress}
    >
      <View className={`w-10 h-10 rounded-xl items-center justify-center mr-4 ${color.bg}`}>
        {icon}
      </View>
      <View className="flex-1">
        <Text className="text-base font-bold text-slate-800">{title}</Text>
        {subtitle && <Text className="text-sm text-slate-500 mt-0.5">{subtitle}</Text>}
      </View>
      <ChevronRight size={20} color="#cbd5e1" />
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-slate-50">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View
          className="pb-12 px-6 rounded-b-[40px] overflow-hidden shadow-lg shadow-slate-900/20 z-10"
          style={{ paddingTop: Math.max(insets.top, 40) + 16 }}
        >
          <LinearGradient colors={['#64748b', '#334155']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }} />
          <Text className="text-white/80 font-bold text-sm tracking-wider uppercase mb-1 relative z-10">Tùy chọn</Text>
          <Text className="text-white text-3xl font-bold tracking-tight relative z-10">Cài đặt</Text>
        </View>

        <View className="px-5 pt-6 pb-12">
          {/* User Profile Card */}
          <View className="bg-white rounded-3xl p-5 mb-6 border border-slate-100 shadow-sm shadow-slate-200/50 flex-row items-center">
            <View className="w-16 h-16 rounded-full bg-slate-100 items-center justify-center mr-4">
              <User size={32} color="#64748b" />
            </View>
            <View className="flex-1">
              <Text className="text-lg font-black text-slate-900 mb-1">
                {userRole === 'admin' ? 'Quản trị viên' : 'Nhân viên'}
              </Text>
              <Text className="text-sm font-medium text-slate-500">{user?.email}</Text>
            </View>
          </View>

          {/* General Settings */}
          <Text className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3 ml-2">Hệ thống</Text>
          <View className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm shadow-slate-200/50 mb-6">
            <SettingItem 
              icon={<Bell size={20} color="#f59e0b" />} 
              title="Thông báo" 
              subtitle="Tùy chỉnh nhận thông báo"
              color={{ bg: 'bg-amber-50' }}
              onPress={() => Alert.alert('Sắp ra mắt', 'Tính năng quản lý thông báo đang được phát triển và sẽ có mặt trong bản cập nhật tới.')}
            />
            <SettingItem 
              icon={<Shield size={20} color="#10b981" />} 
              title="Bảo mật" 
              subtitle="Mật khẩu và xác thực"
              color={{ bg: 'bg-emerald-50' }}
              isLast={true}
              onPress={() => router.push('/change-password')}
            />
          </View>

          {/* Account Actions */}
          <Text className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3 ml-2">Tài khoản</Text>
          <View className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm shadow-slate-200/50 mb-8">
            <TouchableOpacity 
              className="flex-row items-center p-4 bg-white"
              onPress={handleLogout}
            >
              <View className="w-10 h-10 rounded-xl items-center justify-center mr-4 bg-rose-50">
                <LogOut size={20} color="#e11d48" />
              </View>
              <Text className="text-base font-bold text-rose-600 flex-1">Đăng xuất</Text>
            </TouchableOpacity>
          </View>

          <Text className="text-center text-xs font-bold text-slate-400">Phiên bản 1.0.0 (Beta)</Text>
        </View>
      </ScrollView>
    </View>
  );
}
