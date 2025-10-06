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
  Shield,
  Bell,
  MessageCircle,
  TrendingUp,
} from 'lucide-react';
import Link from 'next/link';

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

  // Fetch unread messages count
  useEffect(() => {
    const fetchUnreadCount = async () => {
      try {
        const { data, error } = await supabase
          .from('contacts')
          .select('*', { count: 'exact', head: false })
          .or('status.eq.new,status.eq.unread');

        if (!error && data) {
          setUnreadCount(data.length);
        }
      } catch (error) {
        console.error('Error fetching unread count:', error);
      }
    };

    fetchUnreadCount();

    // Listen for storage events to update count when messages are deleted
    const handleStorageChange = e => {
      if (e.key === 'contactsUpdated') {
        fetchUnreadCount();
      }
    };

    window.addEventListener('storage', handleStorageChange);

    // Also listen for custom event within the same tab
    const handleCustomEvent = () => {
      fetchUnreadCount();
    };
    window.addEventListener('contactsUpdated', handleCustomEvent);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('contactsUpdated', handleCustomEvent);
    };
  }, [supabase]);

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      setUser(session?.user || null);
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
    },
    {
      name: 'Blog Posts',
      href: '/admin/blogs',
      icon: FileText,
      badge: null,
    },
    {
      name: 'Blog Analytics',
      href: '/admin/blogs/analytics',
      icon: TrendingUp,
      badge: null,
    },
    {
      name: 'Blog Comments',
      href: '/admin/blogs/comments',
      icon: MessageCircle,
      badge: pendingCommentsCount > 0 ? pendingCommentsCount.toString() : null,
    },
    {
      name: 'Contact Messages',
      href: '/admin/contacts',
      icon: Mail,
      badge: unreadCount > 0 ? unreadCount.toString() : null,
    },
    {
      name: 'Analytics',
      href: '/admin/analytics',
      icon: BarChart3,
      badge: null,
    },
    {
      name: 'Settings',
      href: '/admin/settings',
      icon: Settings,
      badge: null,
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-float animation-delay-300"></div>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-40 h-screen transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="h-full w-64 backdrop-blur-xl bg-slate-900/50 border-r border-white/10 flex flex-col">
          {/* Logo */}
          <div className="p-6 border-b border-white/10">
            <Link href="/admin" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-white">Admin Panel</h2>
                <p className="text-xs text-slate-400">Bảo Long Scrap</p>
              </div>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {navigation.map(item => {
              const isActive = pathname === item.href;
              const Icon = item.icon;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="flex-1 font-medium">{item.name}</span>
                  {item.badge && (
                    <span className="px-2 py-0.5 text-xs font-semibold bg-red-500 text-white rounded-full">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* User Profile */}
          <div className="p-4 border-t border-white/10">
            <div className="relative">
              <button
                onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-200 text-slate-300 group"
              >
                <div className="w-9 h-9 flex-shrink-0 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                  <span className="text-base font-bold text-white">
                    {user?.email?.charAt(0)?.toUpperCase() || 'A'}
                  </span>
                </div>
                <div className="flex-1 text-left min-w-0 overflow-hidden">
                  <p className="text-sm font-medium text-white truncate leading-tight">
                    {user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Admin'}
                  </p>
                  <p className="text-[11px] text-slate-400 truncate leading-tight mt-0.5">
                    {user?.email || 'admin@baolongscrap.vn'}
                  </p>
                </div>
                <ChevronDown
                  className={`w-4 h-4 flex-shrink-0 transition-transform ${profileMenuOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {/* Profile Dropdown */}
              {profileMenuOpen && (
                <div className="absolute bottom-full left-0 right-0 mb-2 backdrop-blur-xl bg-slate-900/95 border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50">
                  {/* User Info */}
                  <div className="px-4 py-3 border-b border-white/10">
                    <p className="text-sm font-medium text-white truncate">
                      {user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Admin'}
                    </p>
                    <p className="text-xs text-slate-400 truncate">
                      {user?.email || 'admin@baolongscrap.vn'}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-500/10 border border-green-500/20 text-green-400 text-xs rounded-full">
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
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-slate-300 hover:bg-white/5 hover:text-white transition-colors"
                    >
                      <Settings className="w-4 h-4" />
                      <span className="text-sm">Cài đặt tài khoản</span>
                    </button>
                    <button
                      onClick={() => {
                        setProfileMenuOpen(false);
                        router.push('/admin/settings?tab=profile');
                      }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-slate-300 hover:bg-white/5 hover:text-white transition-colors"
                    >
                      <User className="w-4 h-4" />
                      <span className="text-sm">Thông tin cá nhân</span>
                    </button>
                  </div>

                  {/* Logout */}
                  <div className="border-t border-white/10">
                    <button
                      onClick={() => {
                        setProfileMenuOpen(false);
                        handleLogout();
                      }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-red-400 hover:bg-red-500/10 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      <span className="text-sm font-medium">Đăng xuất</span>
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
        <header className="sticky top-0 z-30 backdrop-blur-xl bg-slate-900/50 border-b border-white/10">
          <div className="flex items-center justify-between px-6 py-4">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
            >
              {sidebarOpen ? (
                <X className="w-6 h-6 text-white" />
              ) : (
                <Menu className="w-6 h-6 text-white" />
              )}
            </button>

            {/* Desktop Breadcrumb */}
            <div className="hidden lg:block">
              <h1 className="text-2xl font-bold text-white">
                {navigation.find(item => item.href === pathname)?.name || 'Dashboard'}
              </h1>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
              {/* Notifications */}
              <button className="relative p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                <Bell className="w-5 h-5 text-white" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              {/* Quick Actions */}
              <Link
                href="/"
                target="_blank"
                className="hidden sm:flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors text-white text-sm"
              >
                Xem website
              </Link>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6 relative z-10">{children}</main>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
}
