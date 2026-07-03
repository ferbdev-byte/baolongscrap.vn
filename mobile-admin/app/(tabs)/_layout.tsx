import { Tabs } from 'expo-router';
import { Home, Search, Mail, Settings, Wifi, Briefcase, Truck } from 'lucide-react-native';
import { useAuth } from '@/src/providers/AuthProvider';

export default function TabLayout() {
  const { userRole } = useAuth();

  const isAdmin  = userRole === 'admin';
  const isDriver = userRole === 'driver';

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#16a34a',
        headerShown: false,
        tabBarStyle: { backgroundColor: '#ffffff', borderTopColor: '#f1f5f9' },
      }}
    >
      {/* ── Tổng quan: admin + employee (ẩn với driver) ── */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Tổng quan',
          tabBarIcon: ({ color }) => <Home size={24} color={color} />,
          href: isDriver ? null : undefined,
        }}
      />

      {/* ── Driver Dashboard: chỉ driver ─────────────── */}
      <Tabs.Screen
        name="driver-dashboard"
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ color }) => <Truck size={24} color={color} />,
          href: isDriver ? undefined : null,
        }}
      />

      {/* ── Tra cứu đơn: chỉ admin ───────────────────── */}
      <Tabs.Screen
        name="tracking"
        options={{
          title: 'Tra cứu',
          tabBarIcon: ({ color }) => <Search size={24} color={color} />,
          href: isAdmin ? undefined : null,
        }}
      />

      {/* ── Liên hệ: chỉ admin ───────────────────────── */}
      <Tabs.Screen
        name="contacts"
        options={{
          title: 'Liên hệ',
          tabBarIcon: ({ color }) => <Mail size={24} color={color} />,
          href: isAdmin ? undefined : null,
        }}
      />

      {/* ── Chấm công: admin + employee (ẩn với driver) ── */}
      <Tabs.Screen
        name="attendance"
        options={{
          title: 'Chấm công',
          tabBarIcon: ({ color }) => <Wifi size={24} color={color} />,
          href: isDriver ? null : undefined,
        }}
      />

      {/* ── Cài đặt: tất cả role ─────────────────────── */}
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Cài đặt',
          tabBarIcon: ({ color }) => <Settings size={24} color={color} />,
        }}
      />

      {/* ── Quản lý: chỉ admin ───────────────────────── */}
      <Tabs.Screen
        name="admin"
        options={{
          title: 'Quản lý',
          tabBarIcon: ({ color }) => <Briefcase size={24} color={color} />,
          href: isAdmin ? undefined : null,
        }}
      />
    </Tabs>
  );
}
