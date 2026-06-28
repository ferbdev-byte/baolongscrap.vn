import { View, Text } from 'react-native';

export default function HomeScreen() {
  return (
    <View className="flex-1 bg-slate-50 items-center justify-center p-6">
      <View className="bg-white p-6 rounded-2xl w-full items-center shadow-sm border border-slate-100">
        <Text className="text-xl font-bold text-slate-900 mb-2">Xin chào Admin!</Text>
        <Text className="text-slate-500 text-center">
          Đây là ứng dụng quản lý độc lập dành cho điện thoại.
        </Text>
      </View>
    </View>
  );
}
