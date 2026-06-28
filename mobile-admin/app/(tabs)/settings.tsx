import { View, Text, TouchableOpacity } from 'react-native';
import { useAuth } from '@/src/providers/AuthProvider';
import { supabase } from '@/src/lib/supabase';
import { LogOut } from 'lucide-react-native';

export default function SettingsScreen() {
  const { user } = useAuth();

  return (
    <View className="flex-1 bg-slate-50 p-6">
      <View className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <Text className="text-sm font-bold text-slate-500 mb-1">Tài khoản</Text>
        <Text className="text-lg font-bold text-slate-900 mb-6">{user?.email}</Text>

        <TouchableOpacity
          onPress={() => supabase.auth.signOut()}
          className="flex-row items-center justify-center gap-2 bg-red-50 py-3.5 rounded-xl active:bg-red-100 border border-red-100"
        >
          <LogOut size={20} color="#ef4444" />
          <Text className="text-red-600 font-bold text-base">Đăng xuất</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
