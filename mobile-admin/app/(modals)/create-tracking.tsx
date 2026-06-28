import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, ActivityIndicator, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { supabase } from '@/src/lib/supabase';
import { X, Package, User, FileText, Video, Save, Hash } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function CreateTrackingModal() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [loading, setLoading] = useState(false);

  // Form state
  const [form, setForm] = useState({
    trackingCode: `BL-${Math.floor(100000 + Math.random() * 900000)}`, // Default random code
    clientName: '',
    serviceType: 'Tiêu hủy tài liệu', // Default service
    videoUrl: '',
    certificateUrl: '',
  });

  const handleSave = async () => {
    if (!form.trackingCode.trim() || !form.clientName.trim()) {
      Alert.alert('Thiếu thông tin', 'Vui lòng nhập Mã tra cứu và Tên khách hàng.');
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase
        .from('destruction_tracking')
        .insert([{
          tracking_code: form.trackingCode.trim(),
          client_name: form.clientName.trim(),
          service_type: form.serviceType.trim(),
          video_url: form.videoUrl.trim() || null,
          certificate_url: form.certificateUrl.trim() || null,
          status: 'received'
        }]);

      if (error) {
        if (error.code === '23505') { // Unique constraint violation
          throw new Error('Mã tra cứu này đã tồn tại. Vui lòng tạo mã khác.');
        }
        throw error;
      }

      Alert.alert('Thành công', 'Đã tạo Đơn tiêu hủy mới.', [
        { text: 'OK', onPress: () => router.back() }
      ]);
    } catch (error: any) {
      console.error('Error creating tracking:', error);
      Alert.alert('Lỗi', error.message || 'Không thể tạo đơn lúc này. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      className="flex-1 bg-slate-50" 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Header */}
      <View 
        className="pb-4 px-6 shadow-sm z-10 bg-white"
        style={{ paddingTop: Math.max(insets.top, 20) }}
      >
        <View className="flex-row justify-between items-center mb-2">
          <View>
            <Text className="text-slate-500 font-bold text-xs tracking-wider uppercase">Tạo mới</Text>
            <Text className="text-slate-900 text-2xl font-black tracking-tight">Đơn tiêu hủy</Text>
          </View>
          <TouchableOpacity 
            onPress={() => router.back()}
            className="w-10 h-10 bg-slate-100 rounded-full items-center justify-center"
          >
            <X size={20} color="#64748b" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView className="flex-1 px-6 pt-6" showsVerticalScrollIndicator={false}>
        {/* Form fields */}
        <View className="bg-white rounded-[24px] p-5 shadow-sm shadow-slate-200/50 border border-slate-100 mb-6">
          
          <View className="mb-5">
            <Text className="text-sm font-bold text-slate-700 mb-2">Mã tra cứu</Text>
            <View className="flex-row items-center border border-slate-200 rounded-xl px-4 h-14 bg-slate-50">
              <Hash size={20} color="#94a3b8" />
              <TextInput
                className="flex-1 ml-3 font-bold text-slate-800 text-lg"
                value={form.trackingCode}
                onChangeText={(text) => setForm({ ...form, trackingCode: text })}
                placeholder="VD: BL-123456"
                placeholderTextColor="#cbd5e1"
              />
            </View>
            <Text className="text-xs text-slate-400 mt-1.5 ml-1">Mã tự động sinh, bạn có thể sửa nếu muốn.</Text>
          </View>

          <View className="mb-5">
            <Text className="text-sm font-bold text-slate-700 mb-2">Tên Khách hàng / Công ty <Text className="text-rose-500">*</Text></Text>
            <View className="flex-row items-center border border-slate-200 rounded-xl px-4 h-14 bg-slate-50">
              <User size={20} color="#94a3b8" />
              <TextInput
                className="flex-1 ml-3 font-medium text-slate-800"
                value={form.clientName}
                onChangeText={(text) => setForm({ ...form, clientName: text })}
                placeholder="VD: Công ty TNHH Bảo Long"
                placeholderTextColor="#cbd5e1"
              />
            </View>
          </View>

          <View className="mb-5">
            <Text className="text-sm font-bold text-slate-700 mb-2">Loại Dịch vụ</Text>
            <View className="flex-row items-center border border-slate-200 rounded-xl px-4 h-14 bg-slate-50">
              <Package size={20} color="#94a3b8" />
              <TextInput
                className="flex-1 ml-3 font-medium text-slate-800"
                value={form.serviceType}
                onChangeText={(text) => setForm({ ...form, serviceType: text })}
                placeholder="VD: Tiêu hủy tài liệu"
                placeholderTextColor="#cbd5e1"
              />
            </View>
          </View>

          <View className="mb-5">
            <Text className="text-sm font-bold text-slate-700 mb-2">Link Video (Tuỳ chọn)</Text>
            <View className="flex-row items-center border border-slate-200 rounded-xl px-4 h-14 bg-slate-50">
              <Video size={20} color="#94a3b8" />
              <TextInput
                className="flex-1 ml-3 font-medium text-slate-800"
                value={form.videoUrl}
                onChangeText={(text) => setForm({ ...form, videoUrl: text })}
                placeholder="https://youtube.com/..."
                placeholderTextColor="#cbd5e1"
                autoCapitalize="none"
              />
            </View>
          </View>

          <View className="mb-2">
            <Text className="text-sm font-bold text-slate-700 mb-2">Link Chứng nhận (Tuỳ chọn)</Text>
            <View className="flex-row items-center border border-slate-200 rounded-xl px-4 h-14 bg-slate-50">
              <FileText size={20} color="#94a3b8" />
              <TextInput
                className="flex-1 ml-3 font-medium text-slate-800"
                value={form.certificateUrl}
                onChangeText={(text) => setForm({ ...form, certificateUrl: text })}
                placeholder="https://drive.google.com/..."
                placeholderTextColor="#cbd5e1"
                autoCapitalize="none"
              />
            </View>
          </View>

        </View>

        {/* Submit Button */}
        <TouchableOpacity 
          className="rounded-2xl overflow-hidden mb-12 shadow-sm shadow-blue-500/30"
          onPress={handleSave}
          disabled={loading}
        >
          <LinearGradient 
            colors={loading ? ['#94a3b8', '#64748b'] : ['#0284c7', '#0369a1']} 
            start={{ x: 0, y: 0 }} 
            end={{ x: 1, y: 1 }} 
            className="flex-row items-center justify-center py-4"
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <>
                <Save size={20} color="white" />
                <Text className="text-white font-bold text-lg ml-2">Lưu Đơn Tiêu Hủy</Text>
              </>
            )}
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
