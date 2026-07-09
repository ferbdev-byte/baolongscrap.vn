'use client';

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { createClient } from '@/src/lib/supabase/client';
import {
  LayoutDashboard,
  FileText,
  Mail,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronDown,
  User,
  Users,
  Shield,
  Bell,
  MessageCircle,
  TrendingUp,
  Search,
  Activity,
  MapPin,
} from 'lucide-react';
import Link from 'next/link';
import { Toaster } from 'react-hot-toast';

export default function AdminLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const supabase = createClient();

  const [user, setUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);
  const [pendingCommentsCount, setPendingCommentsCount] = useState(0);

  // Fetch pending comments count
  useEffect(() => {
    const fetchPendingComments = async () => {
      try {
        const { count, error } = await supabase
          .from('blog_comments')
          .select('*', { count: 'exact', head: true })
          .eq('is_approved', false);

        if (!error) {
          setPendingCommentsCount(count || 0);
        }
      } catch (error) {
        console.error('Error fetching pending comments:', error);
      }
    };

    // Initial fetch
    fetchPendingComments();

    // Listen for custom events from comments page (instant update)
    const handleCommentEvent = () => {
      fetchPendingComments();
    };

    window.addEventListener('comment-approved', handleCommentEvent);
    window.addEventListener('comment-rejected', handleCommentEvent);
    window.addEventListener('comment-deleted', handleCommentEvent);
    window.addEventListener('comment-submitted', handleCommentEvent); // New comment event

    return () => {
      window.removeEventListener('comment-approved', handleCommentEvent);
      window.removeEventListener('comment-rejected', handleCommentEvent);
      window.removeEventListener('comment-deleted', handleCommentEvent);
      window.removeEventListener('comment-submitted', handleCommentEvent);
    };
  }, [supabase]);

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      let currentUser = session?.user || null;

      if (currentUser) {
        // Fetch user role
        const { data: roleData } = await supabase
          .from('user_roles')
          .select('role')
          .eq('user_id', currentUser.id)
          .single();

        currentUser = {
          ...currentUser,
          role:
            roleData?.role ||
            (currentUser.email === 'admin@baolongscrap.vn' ? 'admin' : 'employee'),
        };
      }

      setUser(currentUser);
      setLoading(false);
    };

    getUser();
  }, [supabase]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/admin/login');
    router.refresh();
  };

  const navigation = [
    {
      name: 'Dashboard',
      href: '/admin',
      icon: LayoutDashboard,
      badge: null,
      roles: ['admin', 'employee'],
    },
    {
      name: 'Blog Posts',
      href: '/admin/blogs',
      icon: FileText,
      badge: null,
      roles: ['admin', 'employee'],
    },
    {
      name: 'Blog Analytics',
      href: '/admin/blogs/analytics',
      icon: TrendingUp,
      badge: null,
      roles: ['admin'], // Chỉ admin xem thống kê
    },
    {
      name: 'Blog Comments',
      href: '/admin/blogs/comments',
      icon: MessageCircle,
      badge: pendingCommentsCount > 0 ? pendingCommentsCount.toString() : null,
      roles: ['admin', 'employee'],
    },
    {
      name: 'Contact Messages',
      href: '/admin/contacts',
      icon: Mail,
      badge: unreadCount > 0 ? unreadCount.toString() : null,
      roles: ['admin', 'employee'],
    },
    {
      name: 'Bảng Giá Nội Bộ',
      href: '/admin/prices',
      icon: Activity,
      badge: null,
      roles: ['admin', 'employee'],
    },
    {
      name: 'Mã Tra Cứu',
      href: '/admin/tracking',
      icon: Search,
      badge: null,
      roles: ['admin', 'employee'],
    },
    {
      name: 'Theo Dõi Tài Xế',
      href: '/admin/driver-tracking',
      icon: MapPin,
      badge: null,
      roles: ['admin'],
    },
    {
      name: 'Chấm Công',
      href: '/admin/attendance',
      icon: Activity,
      badge: null,
      roles: ['admin'],
    },
    {
      name: 'Quản lý Tài khoản',
      href: '/admin/users',
      icon: Users,
      badge: null,
      roles: ['admin'], // Chỉ admin được quản lý nhân viên
    },
    {
      name: 'Settings',
      href: '/admin/settings',
      icon: Settings,
      badge: null,
      roles: ['admin'], // Chỉ admin được đổi cài đặt hệ thống
    },
  ];

  const filteredNavigation = navigation.filter(
    item => !item.roles || (user && item.roles.includes(user.role))
  );

  // Authorization check for the current pathname
  const isAuthorizedPath = () => {
    if (!user) return true; // Handled by middleware or loading state
    if (pathname === '/admin/login' || pathname === '/admin') return true;

    // Find matching nav item (most specific match first)
    const matchingNav = [...navigation]
      .sort((a, b) => b.href.length - a.href.length)
      .find(item => pathname.startsWith(item.href) && item.href !== '/admin');

    if (matchingNav) {
      return !matchingNav.roles || matchingNav.roles.includes(user.role);
    }

    // If route is not in navigation but starts with /admin, we assume it's protected by admin role by default for safety
    if (pathname.startsWith('/admin')) {
      return user.role === 'admin';
    }
    return true;
  };

  const isAuth = isAuthorizedPath();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-eco-500/30 border-t-eco-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Bỏ qua layout admin (sidebar, topbar) nếu đang ở trang login
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-slate-50 font-jakarta text-slate-900">
      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-40 h-screen transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 shadow-lg lg:shadow-none`}
      >
        <div className="h-full w-64 bg-white border-r border-slate-200 flex flex-col">
          {/* Logo */}
          <div className="p-6 border-b border-slate-100">
            <Link href="/admin" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-eco-600 rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-slate-900 tracking-tight">Admin Panel</h2>
                <p className="text-xs text-slate-500 font-medium">Bảo Long Scrap</p>
              </div>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {filteredNavigation.map(item => {
              const isActive = pathname === item.href;
              const Icon = item.icon;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group font-medium ${
                    isActive
                      ? 'bg-eco-50 text-eco-700 shadow-sm border border-eco-100'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-eco-600'
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 ${isActive ? 'text-eco-600' : 'text-slate-400 group-hover:text-eco-500'}`}
                  />
                  <span className="flex-1">{item.name}</span>
                  {item.badge && (
                    <span className="px-2 py-0.5 text-xs font-bold bg-red-500 text-white rounded-full">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* User Profile */}
          <div className="p-4 border-t border-slate-100 bg-slate-50/50">
            <div className="relative">
              <button
                onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 transition-all duration-200 text-slate-700 group shadow-sm"
              >
                <div className="w-9 h-9 flex-shrink-0 bg-eco-100 text-eco-700 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform">
                  <span className="text-base font-bold">
                    {user?.email?.charAt(0)?.toUpperCase() || 'A'}
                  </span>
                </div>
                <div className="flex-1 text-left min-w-0 overflow-hidden">
                  <p className="text-sm font-bold text-slate-900 truncate leading-tight">
                    {user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Admin'}
                  </p>
                  <p className="text-[11px] text-slate-500 font-medium truncate leading-tight mt-0.5">
                    {user?.email || 'admin@baolongscrap.vn'}
                  </p>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 flex-shrink-0 transition-transform ${profileMenuOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {/* Profile Dropdown */}
              {profileMenuOpen && (
                <div className="absolute bottom-full left-0 right-0 mb-2 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden z-50">
                  {/* User Info */}
                  <div className="px-4 py-3 border-b border-slate-100 bg-slate-50">
                    <p className="text-sm font-bold text-slate-900 truncate">
                      {user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Admin'}
                    </p>
                    <p className="text-xs text-slate-500 font-medium truncate">
                      {user?.email || 'admin@baolongscrap.vn'}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-100 border border-green-200 text-green-700 font-bold text-xs rounded-full">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                        Online
                      </span>
                    </div>
                  </div>

                  {/* Menu Items */}
                  <div className="py-1">
                    <button
                      onClick={() => {
                        setProfileMenuOpen(false);
                        router.push('/admin/settings');
                      }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-slate-600 hover:bg-slate-50 hover:text-eco-600 transition-colors font-medium"
                    >
                      <Settings className="w-4 h-4" />
                      <span className="text-sm">Cài đặt tài khoản</span>
                    </button>
                    <button
                      onClick={() => {
                        setProfileMenuOpen(false);
                        router.push('/admin/settings?tab=profile');
                      }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-slate-600 hover:bg-slate-50 hover:text-eco-600 transition-colors font-medium"
                    >
                      <User className="w-4 h-4" />
                      <span className="text-sm">Thông tin cá nhân</span>
                    </button>
                  </div>

                  {/* Logout */}
                  <div className="border-t border-slate-100">
                    <button
                      onClick={() => {
                        setProfileMenuOpen(false);
                        handleLogout();
                      }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-red-600 hover:bg-red-50 transition-colors font-bold"
                    >
                      <LogOut className="w-4 h-4" />
                      <span className="text-sm">Đăng xuất</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className={`transition-all duration-300 ${sidebarOpen ? 'lg:ml-64' : 'ml-0'}`}>
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
          <div className="flex items-center justify-between px-6 py-4">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
            >
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Desktop Breadcrumb */}
            <div className="hidden lg:block">
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                {navigation.find(item => item.href === pathname)?.name || 'Dashboard'}
              </h1>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
              {/* Notifications */}
              <Link
                href="/admin"
                className="relative p-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 transition-colors"
                title="Xem thông báo"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 border-2 border-white rounded-full animate-pulse"></span>
              </Link>

              {/* Quick Actions */}
              <Link
                href="/"
                target="_blank"
                className="hidden sm:flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 rounded-xl transition-colors text-white font-bold text-sm shadow-sm"
              >
                Xem website
              </Link>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6 relative z-10">
          {!isAuth ? (
            <div className="flex flex-col items-center justify-center min-h-[50vh] text-center animate-fade-in">
              <Shield className="w-16 h-16 text-red-500 mb-4" />
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Truy cập bị từ chối</h2>
              <p className="text-slate-500">Bạn không có quyền truy cập vào khu vực này.</p>
              <Link
                href="/admin"
                className="mt-6 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white transition-colors rounded-xl font-bold"
              >
                Về Bảng Điều Khiển
              </Link>
            </div>
          ) : (
            children
          )}
        </main>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Notifications */}
      <Toaster position="top-right" toastOptions={{ duration: 4000 }} />
    </div>
  );
}
