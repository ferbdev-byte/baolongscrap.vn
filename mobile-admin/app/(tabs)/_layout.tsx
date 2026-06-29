import { Tabs } from 'expo-router';
import { Home, Search, Mail, Settings, Wifi, Briefcase } from 'lucide-react-native';
import { useAuth } from '@/src/providers/AuthProvider';

export default function TabLayout() {
  const { userRole } = useAuth();
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#16a34a', // eco-600
        headerShown: false,
        headerStyle: { backgroundColor: '#ffffff' },
        headerTintColor: '#0f172a', // slate-900
        tabBarStyle: { backgroundColor: '#ffffff', borderTopColor: '#f1f5f9' },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Tổng quan',
          tabBarIcon: ({ color }) => <Home size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="tracking"
        options={{
          title: 'Tra cứu',
          tabBarIcon: ({ color }) => <Search size={24} color={color} />,
          href: userRole === 'admin' ? '/tracking' : null,
        }}
      />
      <Tabs.Screen
        name="contacts"
        options={{
          title: 'Liên hệ',
          tabBarIcon: ({ color }) => <Mail size={24} color={color} />,
          href: userRole === 'admin' ? '/contacts' : null,
        }}
      />
      <Tabs.Screen
        name="attendance"
        options={{
          title: 'Chấm công',
          tabBarIcon: ({ color }) => <Wifi size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Cài đặt',
          tabBarIcon: ({ color }) => <Settings size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="admin"
        options={{
          title: 'Quản lý',
          tabBarIcon: ({ color }) => <Briefcase size={24} color={color} />,
          href: userRole === 'admin' ? '/admin' : null,
        }}
      />
    </Tabs>
  );
}
