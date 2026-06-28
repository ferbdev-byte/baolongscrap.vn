import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, Image } from 'react-native';
import { supabase } from '@/src/lib/supabase';
import { useRouter } from 'expo-router';
import { Shield } from 'lucide-react-native';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function signInWithEmail() {
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });

    if (error) {
      Alert.alert('Đăng nhập thất bại', error.message);
    } else {
      router.replace('/(tabs)');
    }
    setLoading(false);
  }

  return (
    <View className="flex-1 items-center justify-center bg-slate-50 p-6">
      <View className="w-full max-w-sm">
        <View className="items-center mb-10">
          <View className="w-16 h-16 bg-eco-600 rounded-2xl flex items-center justify-center shadow-lg mb-4">
            <Shield size={32} color="white" />
          </View>
          <Text className="text-2xl font-bold text-slate-900">Admin Panel</Text>
          <Text className="text-slate-500 font-medium">Bảo Long Scrap</Text>
        </View>

        <View className="space-y-4">
          <View>
            <Text className="text-sm font-bold text-slate-700 mb-1.5 ml-1">Email</Text>
            <TextInput
              className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:border-eco-500 focus:ring-1 focus:ring-eco-500"
              onChangeText={(text) => setEmail(text)}
              value={email}
              placeholder="admin@baolongscrap.vn"
              autoCapitalize={'none'}
              keyboardType="email-address"
            />
          </View>
          
          <View>
            <Text className="text-sm font-bold text-slate-700 mb-1.5 ml-1">Mật khẩu</Text>
            <TextInput
              className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:border-eco-500 focus:ring-1 focus:ring-eco-500"
              onChangeText={(text) => setPassword(text)}
              value={password}
              secureTextEntry={true}
              placeholder="••••••••"
              autoCapitalize={'none'}
            />
          </View>

          <TouchableOpacity
            className="w-full bg-eco-600 rounded-xl py-3.5 items-center justify-center mt-6 shadow-md shadow-eco-500/30 active:bg-eco-700"
            disabled={loading}
            onPress={() => signInWithEmail()}
          >
            <Text className="text-white font-bold text-base">
              {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
