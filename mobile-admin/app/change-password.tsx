import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { supabase } from '@/src/lib/supabase';
import { useRouter } from 'expo-router';
import { ChevronLeft, Lock } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ChangePasswordScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChangePassword = async () => {
    if (!newPassword || !confirmPassword) {
      Alert.alert('Lỗi', 'Vui lòng nhập đầy đủ thông tin');
      return;
    }
    if (newPassword !== confirmPassword) {
      Alert.alert('Lỗi', 'Mật khẩu xác nhận không khớp');
      return;
    }
    if (newPassword.length < 6) {
      Alert.alert('Lỗi', 'Mật khẩu phải có ít nhất 6 ký tự');
      return;
    }

    try {
      setLoading(true);
      const { error } = await supabase.auth.updateUser({
        password: newPassword
      });

      if (error) throw error;

      Alert.alert('Thành công', 'Đã đổi mật khẩu thành công!', [
        { text: 'OK', onPress: () => router.back() }
      ]);
    } catch (error: any) {
      Alert.alert('Lỗi', error.message || 'Đã có lỗi xảy ra khi đổi mật khẩu');
    } finally {
      setLoading(false);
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
        <Text className="text-lg font-bold text-slate-900">Đổi mật khẩu</Text>
        <View className="w-10 h-10" />
      </View>

      <View className="p-6">
        <View className="items-center mb-8">
          <View className="w-16 h-16 bg-blue-50 rounded-full items-center justify-center mb-4">
            <Lock size={32} color="#3b82f6" />
          </View>
          <Text className="text-slate-500 text-center px-4">
            Mật khẩu mới của bạn phải có độ dài tối thiểu 6 ký tự.
          </Text>
        </View>

        <View className="space-y-4">
          <View>
            <Text className="text-sm font-bold text-slate-700 mb-1.5 ml-1">Mật khẩu mới</Text>
            <TextInput
              className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              onChangeText={setNewPassword}
              value={newPassword}
              secureTextEntry={true}
              placeholder="Nhập mật khẩu mới"
              autoCapitalize="none"
            />
          </View>
          
          <View>
            <Text className="text-sm font-bold text-slate-700 mb-1.5 ml-1">Xác nhận mật khẩu</Text>
            <TextInput
              className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              onChangeText={setConfirmPassword}
              value={confirmPassword}
              secureTextEntry={true}
              placeholder="Nhập lại mật khẩu mới"
              autoCapitalize="none"
            />
          </View>

          <TouchableOpacity
            className="w-full bg-blue-600 rounded-xl py-3.5 items-center justify-center mt-6 shadow-md shadow-blue-500/30 active:bg-blue-700"
            disabled={loading}
            onPress={handleChangePassword}
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text className="text-white font-bold text-base">Cập nhật mật khẩu</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
